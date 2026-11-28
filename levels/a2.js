/* English Path — Level A2 content (Phase 2c: Units 1–12 + level exam)
   Standard A2 (CEFR) everyday English. Same data format as levels/a1.js:
   Vocab word:  w = word, th = Thai meaning, en = short English meaning, e = emoji, ex = example sentence (contains the word), exTh = Thai translation
   brief[skill]: goal + key points shown before each lesson (en / th)
   Listening/Reading: text, textTh, gist, questions {t:'mc'|'tf', q, o, a, why}; Reading texts are 120–200 words
   Question bank is about 2x what one attempt uses; every attempt draws a fresh set. */
window.LEVEL_DATA = window.LEVEL_DATA || {};
(function () {
  const W = (en, th) => ({ en, th });
  const WRITE_STD = [
    W('Join ideas with linking words: and, but, because, so.', 'เชื่อมความคิดด้วยคำเชื่อม: and, but, because, so'),
    W('Before you finish, check: capital letters, spelling, verb forms and punctuation.', 'ก่อนส่งงาน ตรวจ: ตัวพิมพ์ใหญ่ การสะกด รูปกริยา และเครื่องหมายวรรคตอน')
  ];

  window.LEVEL_DATA.A2 = {
    units: [
      /* ================= Unit 1 ================= */
      {
        id: 'a2u1', title: 'People & Personality', grammar: 'comparatives',
        brief: {
          vocab: {
            goal: W('Learn 12 words to describe what people are like.', 'เรียนคำศัพท์ 12 คำสำหรับบรรยายนิสัยของคน'),
            points: [
              W('Personality words describe how a person behaves: friendly, shy, funny, serious.', 'คำบอกบุคลิกภาพอธิบายว่าคนคนหนึ่งเป็นอย่างไร: friendly (เป็นมิตร), shy (ขี้อาย), funny (ตลก), serious (จริงจัง)'),
              W('Some words are positive (helpful, honest, generous) and some are negative (lazy).', 'บางคำเป็นด้านบวก (helpful, honest, generous) และบางคำเป็นด้านลบ (lazy)'),
              W('Say the word, then use it to describe someone you know.', 'พูดคำนั้นออกเสียง แล้วลองใช้บรรยายคนที่คุณรู้จัก')
            ]
          },
          listening: {
            goal: W('Understand a conversation that compares two people.', 'เข้าใจบทสนทนาที่เปรียบเทียบคนสองคน'),
            points: [
              W('Listen for “-er than” and “more … than”: they compare two things.', 'ฟังคำว่า “-er than” และ “more … than” ซึ่งใช้เปรียบเทียบสองสิ่ง'),
              W('Listen for the names: who is being compared with whom?', 'ฟังชื่อคน: ใครถูกเปรียบเทียบกับใคร')
            ]
          },
          reading: {
            goal: W('Read a text about two brothers who are very different (about 130 words).', 'อ่านบทความเกี่ยวกับพี่น้องสองคนที่แตกต่างกันมาก (ประมาณ 130 คำ)'),
            points: [
              W('Text structure: (1) main idea “they are different”, (2) the first person, (3) the second person, (4) a closing thought.', 'โครงสร้าง: (1) ใจความหลัก “พวกเขาต่างกัน” (2) คนแรก (3) คนที่สอง (4) ความคิดปิดท้าย'),
              W('Make a small table in your head: one column for each person.', 'ลองทำตารางในใจ: หนึ่งคอลัมน์ต่อหนึ่งคน')
            ]
          },
          writing: {
            goal: W('Write comparisons with comparative adjectives.', 'เขียนประโยคเปรียบเทียบด้วยคำคุณศัพท์รูปเปรียบเทียบ'),
            points: [
              W('Short adjectives: add -er and use “than”: tall → taller than. (big → bigger, funny → funnier)', 'คำคุณศัพท์สั้น: เติม -er แล้วตามด้วย “than”: tall → taller than (big → bigger, funny → funnier)'),
              W('Long adjectives: use “more” before the adjective: more interesting than.', 'คำคุณศัพท์ยาว: ใช้ “more” หน้าคำนั้น: more interesting than'),
              W('Irregular: good → better, bad → worse.', 'ไม่ปกติ: good → better, bad → worse'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Compare people and things out loud.', 'พูดเปรียบเทียบคนและสิ่งของ'),
            points: [
              W('Stress the adjective and “than”: She is TALLER than me.', 'เน้นเสียงคำคุณศัพท์และ “than”: She is TALLER than me.'),
              W('Say “than” softly: /ðən/.', 'ออกเสียง “than” เบาๆ: /ðən/')
            ]
          }
        },
        vocab: [
          { w: 'personality', th: 'บุคลิกภาพ นิสัย', en: 'the way a person thinks and behaves', e: '🧑', ex: 'She has a warm personality.', exTh: 'เธอมีบุคลิกที่อบอุ่น' },
          { w: 'friendly', th: 'เป็นมิตร', en: 'kind and nice to other people', e: '😊', ex: 'My new neighbour is very friendly.', exTh: 'เพื่อนบ้านใหม่ของฉันเป็นมิตรมาก' },
          { w: 'shy', th: 'ขี้อาย', en: 'not comfortable when you talk to new people', e: '🙈', ex: 'My brother is shy, so he does not talk much.', exTh: 'พี่/น้องชายของฉันขี้อาย เขาจึงไม่ค่อยพูด' },
          { w: 'funny', th: 'ตลก', en: 'making people laugh', e: '😂', ex: 'My uncle is very funny. He makes everyone laugh.', exTh: 'ลุงของฉันตลกมาก เขาทำให้ทุกคนหัวเราะ' },
          { w: 'serious', th: 'จริงจัง', en: 'not joking; thinking carefully about things', e: '🧐', ex: 'The teacher looks serious today.', exTh: 'วันนี้ครูดูจริงจัง' },
          { w: 'polite', th: 'สุภาพ', en: 'showing good manners to other people', e: '🙇', ex: 'It is polite to say thank you.', exTh: 'การพูดขอบคุณเป็นเรื่องสุภาพ' },
          { w: 'lazy', th: 'ขี้เกียจ', en: 'not wanting to work or move', e: '🦥', ex: 'My cat is lazy. It sleeps all day.', exTh: 'แมวของฉันขี้เกียจ มันนอนทั้งวัน' },
          { w: 'hard-working', th: 'ขยันขันแข็ง', en: 'working with a lot of effort', e: '💪', ex: 'She is a hard-working student.', exTh: 'เธอเป็นนักเรียนที่ขยัน' },
          { w: 'generous', th: 'ใจกว้าง ใจดีให้ปัน', en: 'happy to give or share things', e: '🎁', ex: 'He is generous. He always shares his food.', exTh: 'เขาใจกว้าง เขาแบ่งอาหารให้คนอื่นเสมอ' },
          { w: 'honest', th: 'ซื่อสัตย์', en: 'always telling the truth', e: '🤝', ex: 'An honest friend tells you the truth.', exTh: 'เพื่อนที่ซื่อสัตย์บอกความจริงกับคุณ' },
          { w: 'quiet', th: 'เงียบ เงียบสงบ', en: 'not making much noise', e: '🤫', ex: 'Our street is quiet at night.', exTh: 'ถนนของเราเงียบตอนกลางคืน' },
          { w: 'helpful', th: 'ช่วยเหลือดี เป็นประโยชน์', en: 'ready to help other people', e: '🛟', ex: 'The shop assistant was very helpful.', exTh: 'พนักงานร้านช่วยเหลือดีมาก' }
        ],
        listening: {
          title: 'Two Sisters',
          text: 'Emma: Do you know my sisters, Jack?\nJack: I met Lisa. She is very friendly.\nEmma: Yes, Lisa is friendlier than Kate. Kate is shy, but she is more serious about school.\nJack: Who is older?\nEmma: Kate is two years older than Lisa. But Lisa is taller.\nJack: And you?\nEmma: I am younger than both of them, and I think I am funnier!\nJack: Ha ha! Maybe you are.',
          textTh: 'เอ็มมา: แจ็ค คุณรู้จักพี่/น้องสาวของฉันไหม\nแจ็ค: ผมเคยเจอลิซ่า เธอเป็นมิตรมาก\nเอ็มมา: ใช่ ลิซ่าเป็นมิตรกว่าเคท เคทขี้อาย แต่จริงจังเรื่องเรียนมากกว่า\nแจ็ค: ใครอายุมากกว่า\nเอ็มมา: เคทอายุมากกว่าลิซ่าสองปี แต่ลิซ่าสูงกว่า\nแจ็ค: แล้วคุณล่ะ\nเอ็มมา: ฉันอายุน้อยกว่าทั้งสองคน และฉันคิดว่าฉันตลกกว่า!\nแจ็ค: ฮ่าๆ อาจจะใช่',
          gist: 'Emma tells Jack about her sisters Lisa and Kate. Lisa is friendlier and taller; Kate is shyer and older.',
          questions: [
            { t: 'mc', q: 'Who is friendlier?', o: ['Lisa', 'Kate', 'Emma', 'Jack'], a: 0, why: W('“Lisa is friendlier than Kate.”', '“Lisa is friendlier than Kate.” (ลิซ่าเป็นมิตรกว่าเคท)') },
            { t: 'mc', q: 'What is Kate like?', o: ['Funny and loud', 'Shy but serious about school', 'Lazy', 'Very tall'], a: 1, why: W('“Kate is shy, but she is more serious about school.”', '“Kate is shy, but she is more serious about school.” (เคทขี้อายแต่จริงจังเรื่องเรียนกว่า)') },
            { t: 'mc', q: 'Who is older, Kate or Lisa?', o: ['Kate', 'Lisa', 'They are the same age', 'We do not know'], a: 0, why: W('“Kate is two years older than Lisa.”', '“Kate is two years older than Lisa.” (เคทอายุมากกว่าลิซ่าสองปี)') },
            { t: 'mc', q: 'How many years older is Kate?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('“Two years older.”', '“two years older” (มากกว่าสองปี)') },
            { t: 'mc', q: 'Who is taller?', o: ['Kate', 'Lisa', 'Emma', 'Jack'], a: 1, why: W('“But Lisa is taller.”', '“But Lisa is taller.” (แต่ลิซ่าสูงกว่า)') },
            { t: 'tf', q: 'Lisa is shy.', a: false, why: W('Lisa is very friendly. Kate is the shy one.', 'ลิซ่าเป็นมิตรมาก เคทต่างหากที่ขี้อาย') },
            { t: 'tf', q: 'Kate is more serious about school than Lisa.', a: true, why: W('“Kate … is more serious about school.”', '“Kate … is more serious about school.” (เคทจริงจังเรื่องเรียนมากกว่า)') },
            { t: 'tf', q: 'Emma is older than Kate.', a: false, why: W('Emma says “I am younger than both of them.”', 'เอ็มมาพูดว่า “I am younger than both of them.” (ฉันอายุน้อยกว่าทั้งสองคน)') },
            { t: 'mc', q: 'What does Emma say about herself?', o: ['She is younger and funnier.', 'She is older and shyer.', 'She is taller than Lisa.', 'She is lazier than Kate.'], a: 0, why: W('“I am younger than both of them, and I think I am funnier!”', '“I am younger than both of them, and I think I am funnier!” (ฉันอายุน้อยกว่าและตลกกว่า)') },
            { t: 'tf', q: 'Jack met Lisa before.', a: true, why: W('Jack says “I met Lisa.”', 'แจ็คพูดว่า “I met Lisa.” (ผมเคยเจอลิซ่า)') }
          ],
          dictation: ['My sister is taller than me.', 'She is more serious than her brother.', 'This film is better than that one.', 'He is a hard-working student.']
        },
        reading: {
          title: 'Twin Brothers',
          text: 'Sam and Ben are twin brothers, but they are very different. Sam is taller than Ben, and he is stronger too. He plays basketball every day and he is very friendly. He has many friends, and he is always talking and laughing. Ben is shorter than Sam, but he is more serious. He is quieter and he loves reading books. He is also more hard-working at school, and his marks are better than Sam’s marks. Their mother says that Sam is funnier, but Ben is more polite. Sam is not lazy, but he sometimes forgets his homework, and Ben never does. The brothers are different, but they love each other. “I am lucky,” says Sam. “My brother is my best friend.”',
          textTh: 'แซมและเบนเป็นพี่น้องฝาแฝด แต่พวกเขาต่างกันมาก แซมสูงกว่าเบนและแข็งแรงกว่าด้วย เขาเล่นบาสเกตบอลทุกวันและเป็นมิตรมาก เขามีเพื่อนมากมาย และพูดคุยหัวเราะอยู่เสมอ เบนเตี้ยกว่าแซมแต่จริงจังกว่า เขาเงียบกว่าและรักการอ่านหนังสือ เขายังขยันที่โรงเรียนมากกว่า และคะแนนของเขาดีกว่าของแซม แม่ของพวกเขาบอกว่าแซมตลกกว่า แต่เบนสุภาพกว่า แซมไม่ขี้เกียจ แต่บางครั้งเขาลืมการบ้าน ส่วนเบนไม่เคยลืม สองพี่น้องต่างกัน แต่รักกัน “ผมโชคดี” แซมพูด “พี่น้องของผมเป็นเพื่อนที่ดีที่สุด”',
          gist: 'Sam and Ben are twins with different personalities. Sam is friendlier and funnier; Ben is quieter, more serious and more hard-working.',
          tip: W('Short adjectives add -er: tall → taller, quiet → quieter. Long adjectives use more: more serious, more polite. Irregular: good → better. Always use “than”: Sam is taller than Ben.', 'คำคุณศัพท์สั้นเติม -er: tall → taller, quiet → quieter คำยาวใช้ more: more serious, more polite ไม่ปกติ: good → better และต้องใช้ “than” เสมอ: Sam is taller than Ben. (แซมสูงกว่าเบน)'),
          questions: [
            { t: 'mc', q: 'Who is taller?', o: ['Sam', 'Ben', 'Their father', 'They are the same'], a: 0, why: W('“Sam is taller than Ben.”', '“Sam is taller than Ben.” (แซมสูงกว่าเบน)') },
            { t: 'mc', q: 'What does Sam do every day?', o: ['Reads books', 'Plays basketball', 'Cooks dinner', 'Sleeps late'], a: 1, why: W('“He plays basketball every day.”', '“He plays basketball every day.” (เขาเล่นบาสเกตบอลทุกวัน)') },
            { t: 'mc', q: 'Who is more serious?', o: ['Sam', 'Ben', 'Their mother', 'Their friend'], a: 1, why: W('“Ben is shorter than Sam, but he is more serious.”', '“Ben is shorter than Sam, but he is more serious.” (เบนจริงจังกว่า)') },
            { t: 'mc', q: 'Whose marks are better?', o: ['Sam’s marks', 'Ben’s marks', 'Both are the same', 'The text does not say'], a: 1, why: W('“His marks are better than Sam’s marks” — “his” is Ben.', '“his marks are better than Sam’s marks” คำว่า “his” หมายถึงเบน') },
            { t: 'tf', q: 'Sam is shorter than Ben.', a: false, why: W('Sam is taller than Ben.', 'แซมสูงกว่าเบน') },
            { t: 'tf', q: 'Ben is more hard-working at school.', a: true, why: W('“He is also more hard-working at school.”', '“He is also more hard-working at school.” (เขายังขยันที่โรงเรียนมากกว่า)') },
            { t: 'mc', q: 'Who is funnier, according to their mother?', o: ['Sam', 'Ben', 'Both', 'Neither'], a: 0, why: W('“Their mother says that Sam is funnier.”', '“Their mother says that Sam is funnier.” (แม่บอกว่าแซมตลกกว่า)') },
            { t: 'mc', q: 'Who is more polite?', o: ['Sam', 'Ben', 'Their teacher', 'Their mother'], a: 1, why: W('“…but Ben is more polite.”', '“…but Ben is more polite.” (เบนสุภาพกว่า)') },
            { t: 'tf', q: 'Ben talks more than Sam.', a: false, why: W('Ben is quieter. Sam is always talking and laughing.', 'เบนเงียบกว่า ส่วนแซมพูดและหัวเราะอยู่เสมอ') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['Ben is more serious than Sam.', 'Ben is more serious that Sam.', 'Ben is seriouser than Sam.', 'Ben is serious than Sam.'], a: 0, why: W('Long adjectives use “more” and we need “than”.', 'คำคุณศัพท์ยาวใช้ “more” และต้องมี “than”') }
          ]
        },
        writing: {
          fills: [
            { q: 'My brother is ___ than me. (tall)', a: ['taller'], why: W('Short adjective: add -er → taller.', 'คำสั้น เติม -er → taller') },
            { q: 'This book is ___ interesting than that one.', a: ['more'], why: W('“Interesting” is a long adjective: more interesting than.', '“interesting” เป็นคำยาว: more interesting than') },
            { q: 'Tom is ___ than Anna. (funny)', a: ['funnier'], why: W('funny → funnier (y changes to i).', 'funny → funnier (เปลี่ยน y เป็น i)') },
            { q: 'Her English is ___ than mine. (good)', a: ['better'], why: W('Irregular: good → better.', 'ไม่ปกติ: good → better') },
            { q: 'Today the weather is ___ than yesterday. (bad)', a: ['worse'], why: W('Irregular: bad → worse.', 'ไม่ปกติ: bad → worse') },
            { q: 'My room is ___ than yours. (big)', a: ['bigger'], why: W('big → bigger (double the g).', 'big → bigger (เติม g อีกตัว)') },
            { q: 'She is friendlier ___ her sister.', a: ['than'], why: W('We use “than” to compare two things.', 'ใช้ “than” เมื่อเปรียบเทียบสองสิ่ง') },
            { q: 'A cat is ___ than a dog. (quiet)', a: ['quieter'], why: W('quiet → quieter (add -r).', 'quiet → quieter (เติม -r)') }
          ],
          orders: [
            { s: 'My sister is taller than me.', th: 'พี่สาวของฉันสูงกว่าฉัน', why: W('Subject + is + adjective-er + than + person.', 'ประธาน + is + adjective-er + than + บุคคล') },
            { s: 'He is more serious than his brother.', th: 'เขาจริงจังกว่าพี่ชาย', why: W('Subject + is + more + adjective + than + person.', 'ประธาน + is + more + adjective + than + บุคคล') },
            { s: 'This film is better than that one.', th: 'หนังเรื่องนี้ดีกว่าเรื่องนั้น', why: W('Irregular comparative: good → better.', 'รูปเปรียบเทียบไม่ปกติ: good → better') },
            { s: 'Is your house bigger than mine?', th: 'บ้านของคุณใหญ่กว่าของฉันไหม', why: W('Question: Is + noun + comparative + than + …?', 'คำถาม: Is + คำนาม + รูปเปรียบเทียบ + than + …?') }
          ],
          translate: [
            { th: 'พี่สาวของฉันสูงกว่าฉัน', a: ['My sister is taller than me', 'My sister is taller than I am'], why: W('สูงกว่า = taller than.', 'สูงกว่า = taller than') },
            { th: 'หนังสือเล่มนี้น่าสนใจกว่าเล่มนั้น', a: ['This book is more interesting than that one', 'This book is more interesting than that book'], why: W('น่าสนใจกว่า = more interesting than (long adjective).', 'น่าสนใจกว่า = more interesting than (คำยาว)') },
            { th: 'เขาขยันกว่าพี่ชาย', a: ['He is more hard-working than his brother'], why: W('ขยันกว่า = more hard-working than.', 'ขยันกว่า = more hard-working than') },
            { th: 'วันนี้อากาศแย่กว่าเมื่อวาน', a: ['The weather is worse today than yesterday', 'Today the weather is worse than yesterday', 'The weather today is worse than yesterday'], why: W('แย่กว่า = worse than (bad → worse).', 'แย่กว่า = worse than (bad → worse)') }
          ],
          free: {
            prompt: W('Write 3 sentences comparing two people, two places or two things.', 'เขียน 3 ประโยคเปรียบเทียบคนสองคน สถานที่สองแห่ง หรือสิ่งของสองอย่าง'),
            sample: 'My city is bigger than my town. The train is faster than the bus. My cousin is funnier than me.',
            checklist: [
              W('I used comparative adjectives (-er or more).', 'ฉันใช้คำคุณศัพท์รูปเปรียบเทียบ (-er หรือ more)'),
              W('I used “than” in each sentence.', 'ฉันใช้ “than” ในทุกประโยค'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['My sister is taller than me.', 'He is more serious than his brother.', 'This film is better than that one.', 'She is friendlier than I am.', 'Today is warmer than yesterday.'],
          question: { q: 'Who is taller, you or your best friend?', sample: 'My friend is taller than me.' }
        }
      },

      /* ================= Unit 2 ================= */
      {
        id: 'a2u2', title: 'Past Stories', grammar: 'past simple (irregular)',
        brief: {
          vocab: {
            goal: W('Learn 12 words for telling a story in the past.', 'เรียนคำศัพท์ 12 คำสำหรับเล่าเรื่องในอดีต'),
            points: [
              W('Some verbs change completely in the past: go → went, see → saw, take → took.', 'กริยาบางตัวเปลี่ยนรูปในอดีตไปเลย: go → went, see → saw, take → took'),
              W('Story words: suddenly (something quick), then (next), finally (at the end).', 'คำเล่าเรื่อง: suddenly (ทันใดนั้น), then (แล้วก็), finally (ในที่สุด)')
            ]
          },
          listening: {
            goal: W('Understand a short story that someone tells about yesterday.', 'เข้าใจเรื่องเล่าสั้นๆ เกี่ยวกับเมื่อวาน'),
            points: [
              W('Listen for past verbs: found, took, saw, came, gave, wrote.', 'ฟังกริยาอดีต: found, took, saw, came, gave, wrote'),
              W('Put the events in order: first, then, finally.', 'เรียงเหตุการณ์ตามลำดับ: ก่อน แล้ว ในที่สุด')
            ]
          },
          reading: {
            goal: W('Read a story about a holiday morning (about 125 words).', 'อ่านเรื่องเล่าเกี่ยวกับเช้าวันหยุด (ประมาณ 125 คำ)'),
            points: [
              W('Text structure: (1) where and when, (2) something happens, (3) what the people did, (4) how it ended.', 'โครงสร้าง: (1) ที่ไหน เมื่อไหร่ (2) เกิดเหตุการณ์ (3) คนทำอะไร (4) จบอย่างไร'),
              W('Underline every past verb you find.', 'ขีดเส้นใต้กริยาอดีตทุกคำที่พบ')
            ]
          },
          writing: {
            goal: W('Write about the past with irregular verbs.', 'เขียนเรื่องในอดีตด้วยกริยาไม่ปกติ'),
            points: [
              W('Irregular verbs: go → went, see → saw, eat → ate, take → took, write → wrote, find → found.', 'กริยาไม่ปกติ: go → went, see → saw, eat → ate, take → took, write → wrote, find → found'),
              W('Questions and “no”: did / did not + base verb. Did you go? I did not see him.', 'คำถามและปฏิเสธ: did / did not + กริยาช่องเดิม Did you go? I did not see him.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Tell what happened in the past.', 'เล่าเหตุการณ์ที่เกิดขึ้นในอดีต'),
            points: [
              W('Say the past forms clearly: went, saw, took, found.', 'ออกเสียงรูปอดีตให้ชัด: went, saw, took, found'),
              W('Use time words: yesterday, last week, two days ago.', 'ใช้คำบอกเวลา: yesterday, last week, two days ago')
            ]
          }
        },
        vocab: [
          { w: 'story', th: 'เรื่องเล่า นิทาน', en: 'words that tell what happened', e: '📖', ex: 'I wrote a story about my holiday.', exTh: 'ฉันเขียนเรื่องเล่าเกี่ยวกับวันหยุดของฉัน' },
          { w: 'went', th: 'ไป (อดีตของ go)', en: 'the past of “go”', e: '🚶', ex: 'We went to the beach last summer.', exTh: 'เราไปชายหาดเมื่อฤดูร้อนที่แล้ว' },
          { w: 'saw', th: 'เห็น (อดีตของ see)', en: 'the past of “see”', e: '👀', ex: 'I saw a big dog in the park.', exTh: 'ฉันเห็นสุนัขตัวใหญ่ในสวนสาธารณะ' },
          { w: 'took', th: 'เอา พา ใช้ (อดีตของ take)', en: 'the past of “take”', e: '🧳', ex: 'She took a taxi to the airport.', exTh: 'เธอนั่งแท็กซี่ไปสนามบิน' },
          { w: 'found', th: 'พบ เจอ (อดีตของ find)', en: 'the past of “find”', e: '🔎', ex: 'I found a wallet in the street.', exTh: 'ฉันเจอกระเป๋าสตางค์ในถนน' },
          { w: 'lost', th: 'ทำหาย (อดีตของ lose)', en: 'the past of “lose”', e: '😟', ex: 'He lost his keys on the bus.', exTh: 'เขาทำกุญแจหายบนรถบัส' },
          { w: 'ate', th: 'กิน (อดีตของ eat)', en: 'the past of “eat”', e: '🍽️', ex: 'We ate fish for dinner.', exTh: 'เรากินปลาเป็นอาหารเย็น' },
          { w: 'wrote', th: 'เขียน (อดีตของ write)', en: 'the past of “write”', e: '✍️', ex: 'He wrote a letter to his friend.', exTh: 'เขาเขียนจดหมายถึงเพื่อน' },
          { w: 'suddenly', th: 'ทันใดนั้น', en: 'quickly and when you do not expect it', e: '⚡', ex: 'Suddenly the lights went out.', exTh: 'ทันใดนั้นไฟก็ดับ' },
          { w: 'finally', th: 'ในที่สุด', en: 'at the end, after a long time', e: '🏁', ex: 'Finally we arrived at the hotel.', exTh: 'ในที่สุดเราก็มาถึงโรงแรม' },
          { w: 'ago', th: 'ที่แล้ว (นับจากตอนนี้)', en: 'in the past, counting back from now', e: '⏳', ex: 'I met him three years ago.', exTh: 'ฉันพบเขาเมื่อสามปีก่อน' },
          { w: 'then', th: 'แล้วก็ จากนั้น', en: 'after that', e: '➡️', ex: 'We had lunch, then we went home.', exTh: 'เรากินอาหารกลางวัน แล้วก็กลับบ้าน' }
        ],
        listening: {
          title: 'A Lost Wallet',
          text: 'Tom: Hi, Mia. You look happy. What happened?\nMia: I found a wallet in the street this morning!\nTom: Really? What did you do?\nMia: I took it to the police station. I saw a name inside, and the police called the man.\nTom: Was he happy?\nMia: Yes! He came to the station and gave me a big thank you. He wrote his phone number for me, too.\nTom: That was kind of you.',
          textTh: 'ทอม: สวัสดีมีย์ ดูมีความสุขนะ เกิดอะไรขึ้น\nมีย์: เช้านี้ฉันเจอกระเป๋าสตางค์ในถนน!\nทอม: จริงเหรอ แล้วเธอทำอย่างไร\nมีย์: ฉันเอาไปที่สถานีตำรวจ ฉันเห็นชื่อข้างใน และตำรวจก็โทรหาเจ้าของ\nทอม: เขาดีใจไหม\nมีย์: ดีใจมาก! เขามาที่สถานีและขอบคุณฉันอย่างมาก เขาเขียนเบอร์โทรให้ฉันด้วย\nทอม: เธอใจดีนะ',
          gist: 'Mia found a wallet and took it to the police. The owner came to thank her.',
          questions: [
            { t: 'mc', q: 'What did Mia find?', o: ['A phone', 'A wallet', 'A key', 'A bag'], a: 1, why: W('“I found a wallet in the street.”', '“I found a wallet in the street.” (ฉันเจอกระเป๋าสตางค์ในถนน)') },
            { t: 'mc', q: 'Where did she find it?', o: ['In the street', 'On a bus', 'At school', 'In a shop'], a: 0, why: W('“In the street this morning.”', '“in the street this morning” (ในถนนเมื่อเช้านี้)') },
            { t: 'mc', q: 'When did she find it?', o: ['Last night', 'This morning', 'Yesterday', 'Last week'], a: 1, why: W('“This morning.”', '“this morning” (เมื่อเช้านี้)') },
            { t: 'mc', q: 'Where did Mia take the wallet?', o: ['Home', 'To school', 'To the police station', 'To a shop'], a: 2, why: W('“I took it to the police station.”', '“I took it to the police station.” (ฉันเอาไปที่สถานีตำรวจ)') },
            { t: 'mc', q: 'What did Mia see inside the wallet?', o: ['Some money', 'A name', 'A photo', 'A key'], a: 1, why: W('“I saw a name inside.”', '“I saw a name inside.” (ฉันเห็นชื่อข้างใน)') },
            { t: 'tf', q: 'The police called the man.', a: true, why: W('“…the police called the man.”', '“…the police called the man.” (ตำรวจโทรหาเจ้าของ)') },
            { t: 'tf', q: 'Mia kept the wallet.', a: false, why: W('She took it to the police station.', 'เธอเอากระเป๋าไปที่สถานีตำรวจ') },
            { t: 'mc', q: 'What did the man give Mia?', o: ['Some money', 'A big thank you', 'A new wallet', 'Flowers'], a: 1, why: W('“…gave me a big thank you.”', '“…gave me a big thank you.” (ขอบคุณเธออย่างมาก)') },
            { t: 'mc', q: 'What did the man write for Mia?', o: ['His name', 'His address', 'His phone number', 'A letter'], a: 2, why: W('“He wrote his phone number for me.”', '“He wrote his phone number for me.” (เขาเขียนเบอร์โทรให้ฉัน)') },
            { t: 'tf', q: 'Tom found the wallet.', a: false, why: W('Mia found the wallet. Tom only listens.', 'มีย์เป็นคนเจอกระเป๋า ทอมแค่ฟัง') }
          ],
          dictation: ['I found a wallet in the street.', 'She went to the shop yesterday.', 'We saw a good film last night.', 'He took the bus to school.']
        },
        reading: {
          title: 'The Old Key',
          text: 'Last summer my family went to a small town by the sea. On the first morning I woke up early and took a walk on the beach. Suddenly I saw something shiny in the sand. It was an old key! I took it to my father and he said, “Maybe it opens a treasure box.” We laughed, but we looked for a box all day. We did not find one. In the evening we ate fish for dinner and I wrote a story about the key in my notebook. Two days later we went home. I did not lose the key. Now it is on my desk, and I look at it every day. Finally, last week, I read my story to my class, and my teacher said it was very good.',
          textTh: 'ฤดูร้อนที่แล้วครอบครัวของฉันไปเมืองเล็กๆ ริมทะเล เช้าวันแรกฉันตื่นเช้าและเดินเล่นบนชายหาด ทันใดนั้นฉันเห็นของแวววาวในทราย มันเป็นกุญแจเก่า! ฉันเอาไปให้พ่อ พ่อบอกว่า “บางทีมันอาจเปิดหีบสมบัติ” เราหัวเราะ แต่เราก็หากล่องทั้งวัน เราไม่เจอสักกล่อง ตอนเย็นเรากินปลาเป็นอาหารเย็น และฉันเขียนเรื่องเกี่ยวกับกุญแจลงในสมุด สองวันต่อมาเรากลับบ้าน ฉันไม่ทำกุญแจหาย ตอนนี้มันอยู่บนโต๊ะของฉัน และฉันมองมันทุกวัน ในที่สุดเมื่อสัปดาห์ที่แล้ว ฉันอ่านเรื่องของฉันให้ห้องฟัง และครูบอกว่าดีมาก',
          gist: 'On a seaside holiday the writer found an old key, wrote a story about it, and read it to the class.',
          tip: W('Irregular past verbs: go → went, see → saw, take → took, find → found, eat → ate, write → wrote. Negatives and questions use did + base verb: We did not find one. Did you see it?', 'กริยาอดีตไม่ปกติ: go → went, see → saw, take → took, find → found, eat → ate, write → wrote ปฏิเสธและคำถามใช้ did + กริยาช่องเดิม: We did not find one. (เราไม่เจอ) Did you see it? (คุณเห็นไหม)'),
          questions: [
            { t: 'mc', q: 'Where did the family go last summer?', o: ['To a big city', 'To a small town by the sea', 'To the mountains', 'To a farm'], a: 1, why: W('“…went to a small town by the sea.”', '“…went to a small town by the sea.” (ไปเมืองเล็กๆ ริมทะเล)') },
            { t: 'mc', q: 'What did the writer do on the first morning?', o: ['Slept late', 'Took a walk on the beach', 'Wrote a story', 'Cooked fish'], a: 1, why: W('“…woke up early and took a walk on the beach.”', '“…woke up early and took a walk on the beach.” (ตื่นเช้าและเดินเล่นบนชายหาด)') },
            { t: 'mc', q: 'What did the writer find?', o: ['A treasure box', 'An old key', 'A coin', 'A shell'], a: 1, why: W('“It was an old key!”', '“It was an old key!” (เป็นกุญแจเก่า)') },
            { t: 'tf', q: 'The father said the key opens a treasure box.', a: false, why: W('He said “Maybe it opens a treasure box.” Maybe is not sure.', 'พ่อพูดว่า “Maybe it opens a treasure box.” maybe แปลว่า บางที ไม่ได้แน่ใจ') },
            { t: 'tf', q: 'They found a treasure box.', a: false, why: W('“We did not find one.”', '“We did not find one.” (เราไม่เจอสักกล่อง)') },
            { t: 'mc', q: 'What did they eat for dinner?', o: ['Rice', 'Fish', 'Chicken', 'Bread'], a: 1, why: W('“We ate fish for dinner.”', '“We ate fish for dinner.” (เรากินปลาเป็นอาหารเย็น)') },
            { t: 'mc', q: 'What did the writer write in the notebook?', o: ['A letter', 'A story about the key', 'A list', 'A song'], a: 1, why: W('“…I wrote a story about the key in my notebook.”', '“…I wrote a story about the key in my notebook.” (เขียนเรื่องเกี่ยวกับกุญแจ)') },
            { t: 'tf', q: 'The writer lost the key.', a: false, why: W('“I did not lose the key.” It is on the desk now.', '“I did not lose the key.” ตอนนี้กุญแจอยู่บนโต๊ะ') },
            { t: 'mc', q: 'Where is the key now?', o: ['On the beach', 'In the notebook', 'On the desk', 'At school'], a: 2, why: W('“Now it is on my desk.”', '“Now it is on my desk.” (ตอนนี้อยู่บนโต๊ะของฉัน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['We did not find a box.', 'We did not found a box.', 'We not found a box.', 'We did not finding a box.'], a: 0, why: W('After “did not” we use the base verb: find.', 'หลัง “did not” ใช้กริยาช่องเดิม: find') }
          ]
        },
        writing: {
          fills: [
            { q: 'Yesterday I ___ (go) to the market.', a: ['went'], why: W('Irregular: go → went.', 'ไม่ปกติ: go → went') },
            { q: 'She ___ (see) a nice film last night.', a: ['saw'], why: W('Irregular: see → saw.', 'ไม่ปกติ: see → saw') },
            { q: 'We ___ (eat) rice for lunch.', a: ['ate'], why: W('Irregular: eat → ate.', 'ไม่ปกติ: eat → ate') },
            { q: 'He ___ (take) the bus to school.', a: ['took'], why: W('Irregular: take → took.', 'ไม่ปกติ: take → took') },
            { q: 'I ___ (write) a letter last week.', a: ['wrote'], why: W('Irregular: write → wrote.', 'ไม่ปกติ: write → wrote') },
            { q: 'They ___ (find) a wallet in the park.', a: ['found'], why: W('Irregular: find → found.', 'ไม่ปกติ: find → found') },
            { q: 'Did you ___ (go) to school yesterday?', a: ['go'], why: W('After “did” we use the base verb: go.', 'หลัง “did” ใช้กริยาช่องเดิม: go') },
            { q: 'I did not ___ (see) him.', a: ['see'], why: W('After “did not” we use the base verb: see.', 'หลัง “did not” ใช้กริยาช่องเดิม: see') }
          ],
          orders: [
            { s: 'I went to the market yesterday.', th: 'เมื่อวานฉันไปตลาด', why: W('Subject + past verb + place + time.', 'ประธาน + กริยาอดีต + สถานที่ + เวลา') },
            { s: 'She took the bus to school.', th: 'เธอนั่งรถบัสไปโรงเรียน', why: W('Subject + took + the bus + to + place.', 'ประธาน + took + the bus + to + สถานที่') },
            { s: 'Did you see the film?', th: 'คุณดูหนังเรื่องนั้นไหม', why: W('Question: Did + subject + base verb + …?', 'คำถาม: Did + ประธาน + กริยาช่องเดิม + …?') },
            { s: 'We did not find the key.', th: 'เราไม่เจอกุญแจ', why: W('Negative: did not + base verb.', 'ปฏิเสธ: did not + กริยาช่องเดิม') }
          ],
          translate: [
            { th: 'เมื่อวานฉันไปตลาด', a: ['I went to the market yesterday', 'Yesterday I went to the market'], why: W('ไป (past) = went.', 'ไป (อดีต) = went') },
            { th: 'เธอเขียนจดหมายเมื่อสัปดาห์ที่แล้ว', a: ['She wrote a letter last week', 'Last week she wrote a letter'], why: W('เขียน (past) = wrote.', 'เขียน (อดีต) = wrote') },
            { th: 'เราไม่เห็นเขา', a: ['We did not see him', "We didn't see him"], why: W('Negative past: did not + see.', 'ปฏิเสธอดีต: did not + see') },
            { th: 'เมื่อวานคุณไปโรงเรียนหรือเปล่า', a: ['Did you go to school yesterday', 'Did you go to school'], why: W('Question: Did you + go …?', 'คำถาม: Did you + go …?') }
          ],
          free: {
            prompt: W('Write 3 sentences about what you did yesterday or last weekend.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่คุณทำเมื่อวานหรือสุดสัปดาห์ที่แล้ว'),
            sample: 'Yesterday I went to the market. I bought some fruit and I ate lunch with my friend. Then I wrote a letter.',
            checklist: [
              W('I used past simple verbs.', 'ฉันใช้กริยา past simple'),
              W('I used at least one irregular verb.', 'ฉันใช้กริยาไม่ปกติอย่างน้อยหนึ่งตัว'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I went to the market yesterday.', 'She took the bus to school.', 'We saw a good film last night.', 'I found a wallet in the street.', 'Did you go out last weekend?'],
          question: { q: 'What did you do yesterday?', sample: 'I went to school and I ate lunch with my friends.' }
        }
      },

      /* ================= Unit 3 ================= */
      {
        id: 'a2u3', title: 'Travel & Transport', grammar: 'past continuous',
        brief: {
          vocab: {
            goal: W('Learn 12 words for travelling.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับการเดินทาง'),
            points: [
              W('At a station: ticket, platform, passenger. At an airport: flight, luggage.', 'ที่สถานี: ticket (ตั๋ว), platform (ชานชาลา), passenger (ผู้โดยสาร) ที่สนามบิน: flight (เที่ยวบิน), luggage (สัมภาระ)'),
              W('Useful travel verbs: arrive, leave, miss.', 'กริยาที่ใช้บ่อยตอนเดินทาง: arrive (มาถึง), leave (ออกเดินทาง), miss (พลาด)')
            ]
          },
          listening: {
            goal: W('Understand a story about waiting for a train.', 'เข้าใจเรื่องเล่าเกี่ยวกับการรอรถไฟ'),
            points: [
              W('Listen for “was / were + -ing”: it shows what was happening at a time.', 'ฟัง “was / were + -ing” ซึ่งบอกสิ่งที่กำลังเกิดขึ้นในเวลาหนึ่งในอดีต'),
              W('Listen for the times: at nine, at ten.', 'ฟังเวลา: at nine, at ten')
            ]
          },
          reading: {
            goal: W('Read a text about a long train journey (about 140 words).', 'อ่านบทความเกี่ยวกับการเดินทางด้วยรถไฟระยะไกล (ประมาณ 140 คำ)'),
            points: [
              W('Text structure: (1) setting, (2) a problem, (3) what the person did, (4) the end of the journey.', 'โครงสร้าง: (1) ฉาก (2) ปัญหา (3) คนนั้นทำอะไร (4) จบการเดินทาง'),
              W('Find the actions that were in progress: “was waiting”, “was drinking”.', 'หาการกระทำที่กำลังเกิดอยู่: “was waiting”, “was drinking”')
            ]
          },
          writing: {
            goal: W('Write about what was happening in the past.', 'เขียนสิ่งที่กำลังเกิดขึ้นในอดีต'),
            points: [
              W('was / were + verb-ing: I was waiting. They were playing.', 'was / were + กริยา-ing: I was waiting. (ฉันกำลังรออยู่) They were playing. (พวกเขากำลังเล่นอยู่)'),
              W('Use “when” and “while” to join two actions: I was walking when it started to rain.', 'ใช้ “when” และ “while” เชื่อมสองเหตุการณ์: I was walking when it started to rain. (ฉันกำลังเดินอยู่ตอนฝนเริ่มตก)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Say what you were doing at a time in the past.', 'พูดว่าคุณกำลังทำอะไรอยู่ในเวลาหนึ่งในอดีต'),
            points: [
              W('Say “was” and “were” softly: /wəz/, /wɜː/.', 'ออกเสียง “was” และ “were” เบาๆ: /wəz/, /wɜː/'),
              W('Stress the -ing verb: I was WAITING.', 'เน้นกริยา -ing: I was WAITING.')
            ]
          }
        },
        vocab: [
          { w: 'journey', th: 'การเดินทาง', en: 'a trip from one place to another', e: '🧭', ex: 'The journey to the beach takes two hours.', exTh: 'การเดินทางไปชายหาดใช้เวลาสองชั่วโมง' },
          { w: 'ticket', th: 'ตั๋ว', en: 'a piece of paper that lets you travel', e: '🎫', ex: 'I bought a train ticket online.', exTh: 'ฉันซื้อตั๋วรถไฟทางอินเทอร์เน็ต' },
          { w: 'platform', th: 'ชานชาลา', en: 'the place at a station where you wait for a train', e: '🚉', ex: 'The train leaves from platform four.', exTh: 'รถไฟออกจากชานชาลาที่สี่' },
          { w: 'airport', th: 'สนามบิน', en: 'a place where planes arrive and leave', e: '🛫', ex: 'We arrived at the airport early.', exTh: 'เรามาถึงสนามบินเร็ว' },
          { w: 'passenger', th: 'ผู้โดยสาร', en: 'a person who travels in a bus, train or plane', e: '🧑‍🤝‍🧑', ex: 'Every passenger needs a ticket.', exTh: 'ผู้โดยสารทุกคนต้องมีตั๋ว' },
          { w: 'luggage', th: 'สัมภาระ กระเป๋าเดินทาง', en: 'the bags you take on a journey', e: '🧳', ex: 'My luggage is very heavy.', exTh: 'สัมภาระของฉันหนักมาก' },
          { w: 'flight', th: 'เที่ยวบิน', en: 'a journey in a plane', e: '✈️', ex: 'Our flight leaves at nine.', exTh: 'เที่ยวบินของเราออกตอนเก้าโมง' },
          { w: 'delayed', th: 'ล่าช้า', en: 'later than planned', e: '⏰', ex: 'The train is delayed by twenty minutes.', exTh: 'รถไฟล่าช้ายี่สิบนาที' },
          { w: 'arrive', th: 'มาถึง', en: 'to get to a place', e: '📍', ex: 'We arrive in London at noon.', exTh: 'เรามาถึงลอนดอนตอนเที่ยง' },
          { w: 'leave', th: 'ออกไป จากไป', en: 'to go away from a place', e: '👋', ex: 'We must leave home at seven.', exTh: 'เราต้องออกจากบ้านตอนเจ็ดโมง' },
          { w: 'miss', th: 'พลาด ตกรถ', en: 'to be too late for something', e: '😮', ex: 'Hurry, or we will miss the bus.', exTh: 'รีบหน่อย ไม่งั้นเราจะตกรถบัส' },
          { w: 'crowded', th: 'แออัด', en: 'with too many people', e: '👥', ex: 'The bus was crowded this morning.', exTh: 'เช้านี้รถบัสแออัด' }
        ],
        listening: {
          title: 'At the Station',
          text: 'Tom: Hello, Anna! Where were you at nine o’clock? I called you.\nAnna: I was waiting for my train at the station. It was delayed.\nTom: Oh no. What were you doing while you were waiting?\nAnna: I was reading a book and drinking coffee. Then it started to rain, and everybody was running into the station.\nTom: When did the train arrive?\nAnna: At ten. It was crowded, but I found a seat.',
          textTh: 'ทอม: สวัสดีแอนนา ตอนเก้าโมงเธออยู่ที่ไหน ฉันโทรหาเธอ\nแอนนา: ฉันกำลังรอรถไฟอยู่ที่สถานี รถไฟล่าช้า\nทอม: โอ้ ไม่นะ ระหว่างรอเธอทำอะไรอยู่\nแอนนา: ฉันกำลังอ่านหนังสือและดื่มกาแฟ แล้วฝนก็เริ่มตก และทุกคนก็กำลังวิ่งเข้าสถานี\nทอม: รถไฟมาถึงตอนไหน\nแอนนา: สิบโมง แออัดมาก แต่ฉันหาที่นั่งได้',
          gist: 'Anna was waiting at the station because her train was delayed. The train arrived at ten.',
          questions: [
            { t: 'mc', q: 'Where was Anna at nine o’clock?', o: ['At home', 'At the station', 'On the train', 'At work'], a: 1, why: W('“I was waiting for my train at the station.”', '“I was waiting for my train at the station.” (ฉันกำลังรอรถไฟที่สถานี)') },
            { t: 'mc', q: 'Why was she waiting a long time?', o: ['She lost her ticket.', 'Her train was delayed.', 'She was early.', 'She missed the bus.'], a: 1, why: W('“It was delayed.”', '“It was delayed.” (รถไฟล่าช้า)') },
            { t: 'mc', q: 'What was Anna doing while she was waiting?', o: ['Reading and drinking coffee', 'Sleeping', 'Writing a letter', 'Talking on the phone'], a: 0, why: W('“I was reading a book and drinking coffee.”', '“I was reading a book and drinking coffee.” (กำลังอ่านหนังสือและดื่มกาแฟ)') },
            { t: 'mc', q: 'What started to happen?', o: ['It started to rain.', 'It started to snow.', 'The train started.', 'The lights went out.'], a: 0, why: W('“Then it started to rain.”', '“Then it started to rain.” (แล้วฝนก็เริ่มตก)') },
            { t: 'mc', q: 'What were the people doing when it rained?', o: ['Running into the station', 'Waiting outside', 'Buying tickets', 'Singing'], a: 0, why: W('“…everybody was running into the station.”', '“…everybody was running into the station.” (ทุกคนกำลังวิ่งเข้าสถานี)') },
            { t: 'tf', q: 'Anna was driving at nine o’clock.', a: false, why: W('She was waiting at the station.', 'เธอกำลังรออยู่ที่สถานี') },
            { t: 'mc', q: 'What time did the train arrive?', o: ['At nine', 'At ten', 'At eleven', 'At twelve'], a: 1, why: W('“At ten.”', '“At ten.” (สิบโมง)') },
            { t: 'tf', q: 'The train was empty.', a: false, why: W('“It was crowded.”', '“It was crowded.” (แออัด)') },
            { t: 'tf', q: 'Anna found a seat on the train.', a: true, why: W('“…but I found a seat.”', '“…but I found a seat.” (แต่ฉันหาที่นั่งได้)') },
            { t: 'tf', q: 'Tom called Anna.', a: true, why: W('Tom says “I called you.”', 'ทอมพูดว่า “I called you.” (ฉันโทรหาเธอ)') }
          ],
          dictation: ['I was waiting for the train.', 'It was raining when we arrived.', 'What were you doing at nine?', 'The flight was delayed.']
        },
        reading: {
          title: 'A Long Journey',
          text: 'Last Friday Emma travelled to her grandmother’s house by train. She was carrying a big bag when she arrived at the station. It was raining, and the platform was crowded. While she was waiting, an announcement said that her train was delayed. Emma was not happy, so she went to a small café. She was drinking tea when a friendly woman asked, “Is this seat free?” They talked for an hour. The woman was going to the same town! When the train finally arrived, they sat together and watched the green fields through the window. The journey was long, but it was not boring. Emma was very tired, but she was happy. She arrived at six o’clock and her grandmother was waiting for her at the gate.',
          textTh: 'วันศุกร์ที่แล้วเอ็มมาเดินทางไปบ้านคุณยายด้วยรถไฟ เธอกำลังถือกระเป๋าใบใหญ่ตอนมาถึงสถานี ฝนกำลังตกและชานชาลาแออัด ระหว่างที่เธอรออยู่ มีประกาศว่ารถไฟของเธอล่าช้า เอ็มมาไม่สบายใจ เธอจึงเข้าไปในร้านกาแฟเล็กๆ เธอกำลังดื่มชาอยู่ตอนที่ผู้หญิงใจดีคนหนึ่งถามว่า “ที่นั่งนี้ว่างไหมคะ” พวกเขาคุยกันหนึ่งชั่วโมง ผู้หญิงคนนั้นกำลังไปเมืองเดียวกัน! เมื่อรถไฟมาถึงในที่สุด พวกเขานั่งด้วยกันและมองทุ่งหญ้าสีเขียวผ่านหน้าต่าง การเดินทางยาวนานแต่ไม่น่าเบื่อ เอ็มมาเหนื่อยมากแต่มีความสุข เธอมาถึงตอนหกโมงเย็นและคุณยายกำลังรอเธออยู่ที่ประตู',
          gist: 'Emma’s train was delayed. She met a friendly woman at a café and they travelled together.',
          tip: W('Past continuous = was / were + verb-ing. It shows an action in progress at a time in the past: She was waiting. Use “while” for the longer action and “when” for a shorter event: She was drinking tea when a woman asked a question.', 'past continuous = was / were + กริยา-ing บอกการกระทำที่กำลังดำเนินอยู่ในเวลาหนึ่งในอดีต: She was waiting. (เธอกำลังรออยู่) ใช้ “while” กับการกระทำที่ยาวกว่า และ “when” กับเหตุการณ์สั้นๆ: She was drinking tea when a woman asked a question.'),
          questions: [
            { t: 'mc', q: 'How did Emma travel to her grandmother’s house?', o: ['By bus', 'By train', 'By car', 'By plane'], a: 1, why: W('“…travelled to her grandmother’s house by train.”', '“…travelled to her grandmother’s house by train.” (เดินทางไปบ้านคุณยายด้วยรถไฟ)') },
            { t: 'mc', q: 'What was the weather like at the station?', o: ['Sunny', 'Rainy', 'Windy and cold', 'Hot'], a: 1, why: W('“It was raining.”', '“It was raining.” (ฝนกำลังตก)') },
            { t: 'mc', q: 'What did the announcement say?', o: ['The train was delayed.', 'The station was closed.', 'The train was early.', 'The platform changed.'], a: 0, why: W('“…her train was delayed.”', '“…her train was delayed.” (รถไฟของเธอล่าช้า)') },
            { t: 'mc', q: 'Where did Emma go while she was waiting?', o: ['To a small café', 'To a shop', 'Home', 'To the park'], a: 0, why: W('“…she went to a small café.”', '“…she went to a small café.” (เธอเข้าไปในร้านกาแฟเล็กๆ)') },
            { t: 'mc', q: 'What was Emma drinking?', o: ['Coffee', 'Tea', 'Water', 'Juice'], a: 1, why: W('“She was drinking tea.”', '“She was drinking tea.” (เธอกำลังดื่มชา)') },
            { t: 'tf', q: 'The woman asked about a seat.', a: true, why: W('“Is this seat free?”', '“Is this seat free?” (ที่นั่งนี้ว่างไหม)') },
            { t: 'tf', q: 'The woman was going to a different town.', a: false, why: W('“The woman was going to the same town!”', '“The woman was going to the same town!” (ไปเมืองเดียวกัน)') },
            { t: 'mc', q: 'What did they see through the window?', o: ['The sea', 'Green fields', 'A big city', 'Mountains'], a: 1, why: W('“…watched the green fields through the window.”', '“…watched the green fields through the window.” (มองทุ่งหญ้าสีเขียว)') },
            { t: 'tf', q: 'The journey was boring.', a: false, why: W('“The journey was long, but it was not boring.”', '“The journey was long, but it was not boring.” (ยาวแต่ไม่น่าเบื่อ)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['She was waiting for the train.', 'She waiting for the train.', 'She was wait for the train.', 'She were waiting for the train.'], a: 0, why: W('Past continuous: was + verb-ing. With “she” we use “was”.', 'past continuous: was + กริยา-ing และประธาน “she” ใช้ “was”') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ for the bus at eight. (wait)', a: ['was waiting'], why: W('I + was + verb-ing: was waiting.', 'I + was + กริยา-ing: was waiting') },
            { q: 'They ___ football when it started to rain. (play)', a: ['were playing'], why: W('They + were + verb-ing: were playing.', 'They + were + กริยา-ing: were playing') },
            { q: 'What ___ you doing at nine?', a: ['were'], why: W('“You” goes with “were”.', '“you” ใช้กับ “were”') },
            { q: 'She was ___ a book. (read)', a: ['reading'], why: W('was + verb-ing: reading.', 'was + กริยา-ing: reading') },
            { q: 'It ___ raining when we arrived.', a: ['was'], why: W('“It” goes with “was”.', '“it” ใช้กับ “was”') },
            { q: 'We were waiting ___ the train was delayed.', a: ['when', 'while'], why: W('“When” or “while” joins two past events.', '“when” หรือ “while” ใช้เชื่อมสองเหตุการณ์ในอดีต') },
            { q: 'He ___ driving to work at seven.', a: ['was'], why: W('“He” goes with “was”.', '“he” ใช้กับ “was”') },
            { q: 'I was ___ home when I saw a dog. (walk)', a: ['walking'], why: W('was + verb-ing: walking.', 'was + กริยา-ing: walking') }
          ],
          orders: [
            { s: 'I was waiting for the train.', th: 'ฉันกำลังรอรถไฟอยู่', why: W('Subject + was + verb-ing + …', 'ประธาน + was + กริยา-ing + …') },
            { s: 'What were you doing at nine?', th: 'ตอนเก้าโมงคุณกำลังทำอะไรอยู่', why: W('Question: What + were + you + verb-ing + time?', 'คำถาม: What + were + you + กริยา-ing + เวลา?') },
            { s: 'It was raining when we arrived.', th: 'ฝนกำลังตกตอนเรามาถึง', why: W('Long action (was raining) + when + short event (arrived).', 'การกระทำที่ยาว (was raining) + when + เหตุการณ์สั้น (arrived)') },
            { s: 'She was reading while she was waiting.', th: 'เธออ่านหนังสือระหว่างที่รออยู่', why: W('Two actions at the same time with “while”.', 'สองการกระทำพร้อมกันใช้ “while”') }
          ],
          translate: [
            { th: 'ฉันกำลังรอรถไฟอยู่', a: ['I was waiting for the train'], why: W('กำลังรอ (past) = was waiting.', 'กำลังรอ (อดีต) = was waiting') },
            { th: 'ตอนเก้าโมงคุณกำลังทำอะไรอยู่', a: ['What were you doing at nine', 'What were you doing at nine o’clock', "What were you doing at nine o'clock"], why: W('Question: What were you doing …?', 'คำถาม: What were you doing …?') },
            { th: 'ฝนกำลังตกตอนเรามาถึง', a: ['It was raining when we arrived'], why: W('กำลังตก = was raining; ตอน = when.', 'กำลังตก = was raining; ตอน = when') },
            { th: 'เที่ยวบินของเราล่าช้า', a: ['Our flight was delayed', 'Our flight was late'], why: W('ล่าช้า = delayed.', 'ล่าช้า = delayed') }
          ],
          free: {
            prompt: W('Write 3 sentences about what you were doing yesterday at a certain time.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่คุณกำลังทำอยู่เมื่อวานในเวลาหนึ่ง'),
            sample: 'At eight o’clock yesterday I was having breakfast. My brother was watching TV. It was raining while we were eating.',
            checklist: [
              W('I used was / were + verb-ing.', 'ฉันใช้ was / were + กริยา-ing'),
              W('I used when or while at least once.', 'ฉันใช้ when หรือ while อย่างน้อยหนึ่งครั้ง'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I was waiting for the train.', 'It was raining when we arrived.', 'What were you doing at nine?', 'The bus was crowded.', 'Our flight was delayed.'],
          question: { q: 'How do you usually travel to school or work?', sample: 'I usually go by bus.' }
        }
      },

      /* ================= Unit 4 ================= */
      {
        id: 'a2u4', title: 'Health & Body', grammar: 'should, have to',
        brief: {
          vocab: {
            goal: W('Learn 12 words about health and going to the doctor.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับสุขภาพและการไปหาหมอ'),
            points: [
              W('Problems: headache, fever, cough, sore throat, stomach ache.', 'อาการ: headache (ปวดหัว), fever (ไข้), cough (ไอ), sore throat (เจ็บคอ), stomach ache (ปวดท้อง)'),
              W('Help: medicine, pharmacy, appointment, rest, advice.', 'สิ่งที่ช่วยได้: medicine (ยา), pharmacy (ร้านขายยา), appointment (นัดหมาย), rest (พักผ่อน), advice (คำแนะนำ)')
            ]
          },
          listening: {
            goal: W('Understand a visit to the doctor.', 'เข้าใจบทสนทนาตอนไปหาหมอ'),
            points: [
              W('Listen for the problems the patient has.', 'ฟังอาการที่ผู้ป่วยมี'),
              W('Listen for advice: “should”, “shouldn’t” and “have to”.', 'ฟังคำแนะนำ: “should”, “shouldn’t” และ “have to”')
            ]
          },
          reading: {
            goal: W('Read a text with advice about healthy habits (about 135 words).', 'อ่านบทความที่ให้คำแนะนำเรื่องนิสัยสุขภาพดี (ประมาณ 135 คำ)'),
            points: [
              W('Text structure: (1) introduction, (2) a list of tips in order, (3) advice for when you are ill, (4) closing sentence.', 'โครงสร้าง: (1) บทนำ (2) รายการคำแนะนำเรียงลำดับ (3) คำแนะนำเมื่อป่วย (4) ประโยคปิด'),
              W('Look for “should” and “shouldn’t”: they give advice.', 'หา “should” และ “shouldn’t” ซึ่งใช้ให้คำแนะนำ')
            ]
          },
          writing: {
            goal: W('Give advice with should / shouldn’t and say what is necessary with have to.', 'ให้คำแนะนำด้วย should / shouldn’t และบอกสิ่งที่จำเป็นด้วย have to'),
            points: [
              W('should + base verb = a good idea: You should rest. shouldn’t = not a good idea.', 'should + กริยาช่องเดิม = เป็นความคิดที่ดี: You should rest. (คุณควรพักผ่อน) shouldn’t = ไม่ควร'),
              W('have to = it is necessary: I have to see a doctor. (he / she → has to)', 'have to = จำเป็นต้องทำ: I have to see a doctor. (ฉันต้องไปหาหมอ) (he / she → has to)'),
              W('don’t have to = it is not necessary: You don’t have to come back.', 'don’t have to = ไม่จำเป็นต้องทำ: You don’t have to come back. (คุณไม่จำเป็นต้องกลับมา)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Give friendly advice and talk about what you have to do.', 'ให้คำแนะนำอย่างเป็นมิตรและพูดเรื่องสิ่งที่ต้องทำ'),
            points: [
              W('Use a kind voice for advice: You should REST.', 'ใช้น้ำเสียงเป็นมิตรเวลาให้คำแนะนำ: You should REST.'),
              W('Say “have to” as one word: “hafta”.', 'พูด “have to” ติดกันเหมือนคำเดียว: “แฮฟทู”')
            ]
          }
        },
        vocab: [
          { w: 'headache', th: 'ปวดหัว', en: 'a pain in your head', e: '🤕', ex: 'I have a headache, so I cannot read.', exTh: 'ฉันปวดหัว ฉันจึงอ่านหนังสือไม่ได้' },
          { w: 'fever', th: 'ไข้ ตัวร้อน', en: 'a high body temperature when you are ill', e: '🌡️', ex: 'He has a fever and he feels hot.', exTh: 'เขามีไข้และรู้สึกร้อน' },
          { w: 'cough', th: 'อาการไอ ไอ', en: 'to push air out of your throat with a noise', e: '😷', ex: 'I have a bad cough.', exTh: 'ฉันไอหนัก' },
          { w: 'sore', th: 'เจ็บ ปวดแสบ', en: 'painful', e: '😣', ex: 'I have a sore throat.', exTh: 'ฉันเจ็บคอ' },
          { w: 'stomach', th: 'ท้อง กระเพาะ', en: 'the part of your body where food goes', e: '🤢', ex: 'My stomach hurts after lunch.', exTh: 'ท้องของฉันปวดหลังอาหารกลางวัน' },
          { w: 'medicine', th: 'ยา', en: 'something you take to feel better', e: '💊', ex: 'Take this medicine twice a day.', exTh: 'กินยานี้วันละสองครั้ง' },
          { w: 'pharmacy', th: 'ร้านขายยา', en: 'a shop where you buy medicine', e: '🏪', ex: 'You can buy it at the pharmacy.', exTh: 'คุณซื้อได้ที่ร้านขายยา' },
          { w: 'appointment', th: 'การนัดหมาย', en: 'a time you arrange to see someone', e: '📅', ex: 'I have a doctor’s appointment at ten.', exTh: 'ฉันมีนัดกับหมอตอนสิบโมง' },
          { w: 'rest', th: 'พักผ่อน', en: 'to relax and stop working', e: '🛌', ex: 'You should rest at home today.', exTh: 'วันนี้คุณควรพักผ่อนที่บ้าน' },
          { w: 'healthy', th: 'มีสุขภาพดี', en: 'good for your body; not ill', e: '🥗', ex: 'Fruit and vegetables are healthy food.', exTh: 'ผลไม้และผักเป็นอาหารที่ดีต่อสุขภาพ' },
          { w: 'exercise', th: 'การออกกำลังกาย', en: 'activity that keeps your body strong', e: '🏃', ex: 'Regular exercise is good for you.', exTh: 'การออกกำลังกายสม่ำเสมอดีต่อคุณ' },
          { w: 'advice', th: 'คำแนะนำ', en: 'an idea about what someone should do', e: '💡', ex: 'Can I ask you for some advice?', exTh: 'ฉันขอคำแนะนำหน่อยได้ไหม' }
        ],
        listening: {
          title: 'At the Doctor’s',
          text: 'Doctor: Good morning, Ben. What’s the problem?\nBen: I have a headache and a sore throat. I also have a cough.\nDoctor: Did it start yesterday?\nBen: Yes, it did.\nDoctor: You have a small fever, too. You should stay at home and rest. You should drink a lot of water, and you shouldn’t go to work for two days.\nBen: Do I have to take medicine?\nDoctor: Yes, you have to take this medicine three times a day. You don’t have to come back, but call me if you feel worse.',
          textTh: 'หมอ: สวัสดีตอนเช้า เบน มีปัญหาอะไรคะ\nเบน: ผมปวดหัวและเจ็บคอ แล้วก็ไอด้วยครับ\nหมอ: เริ่มเป็นตั้งแต่เมื่อวานไหมคะ\nเบน: ใช่ครับ\nหมอ: คุณมีไข้ต่ำๆ ด้วย คุณควรอยู่บ้านและพักผ่อน ควรดื่มน้ำเยอะๆ และไม่ควรไปทำงานสองวัน\nเบน: ผมต้องกินยาไหมครับ\nหมอ: ต้องค่ะ คุณต้องกินยานี้วันละสามครั้ง คุณไม่จำเป็นต้องกลับมาหาอีก แต่ถ้ารู้สึกแย่ลงให้โทรหาฉัน',
          gist: 'Ben has a headache, a sore throat, a cough and a small fever. The doctor gives him advice and medicine.',
          questions: [
            { t: 'mc', q: 'What problems does Ben have?', o: ['Headache, sore throat and cough', 'Stomach ache and fever only', 'A cold and a sore leg', 'Only a headache'], a: 0, why: W('“I have a headache and a sore throat. I also have a cough.”', '“I have a headache and a sore throat. I also have a cough.” (ปวดหัว เจ็บคอ และไอ)') },
            { t: 'mc', q: 'When did the problems start?', o: ['Yesterday', 'Last week', 'This morning', 'Two days ago'], a: 0, why: W('The doctor asks “Did it start yesterday?” and Ben says “Yes, it did.”', 'หมอถามว่า “Did it start yesterday?” และเบนตอบว่า “Yes, it did.”') },
            { t: 'mc', q: 'What else does Ben have?', o: ['A small fever', 'A broken arm', 'A bad stomach', 'Nothing else'], a: 0, why: W('“You have a small fever, too.”', '“You have a small fever, too.” (คุณมีไข้ต่ำๆ ด้วย)') },
            { t: 'mc', q: 'What should Ben do?', o: ['Stay at home and rest', 'Go to work', 'Do exercise', 'Go to the pharmacy'], a: 0, why: W('“You should stay at home and rest.”', '“You should stay at home and rest.” (คุณควรอยู่บ้านและพักผ่อน)') },
            { t: 'tf', q: 'The doctor says Ben should drink a lot of water.', a: true, why: W('“You should drink a lot of water.”', '“You should drink a lot of water.” (คุณควรดื่มน้ำเยอะๆ)') },
            { t: 'mc', q: 'For how many days shouldn’t Ben go to work?', o: ['One', 'Two', 'Three', 'Five'], a: 1, why: W('“You shouldn’t go to work for two days.”', '“You shouldn’t go to work for two days.” (ไม่ควรไปทำงานสองวัน)') },
            { t: 'mc', q: 'How often does Ben have to take the medicine?', o: ['Once a day', 'Twice a day', 'Three times a day', 'Every hour'], a: 2, why: W('“You have to take this medicine three times a day.”', '“You have to take this medicine three times a day.” (ต้องกินยาวันละสามครั้ง)') },
            { t: 'tf', q: 'Ben has to come back to the doctor.', a: false, why: W('“You don’t have to come back.”', '“You don’t have to come back.” (ไม่จำเป็นต้องกลับมา)') },
            { t: 'mc', q: 'When should Ben call the doctor?', o: ['If he feels worse', 'Every day', 'Tomorrow morning', 'Never'], a: 0, why: W('“…call me if you feel worse.”', '“…call me if you feel worse.” (ถ้ารู้สึกแย่ลงให้โทรหา)') },
            { t: 'tf', q: 'Ben has a stomach ache.', a: false, why: W('Ben has a headache, a sore throat and a cough. He does not say he has a stomach ache.', 'เบนปวดหัว เจ็บคอ และไอ เขาไม่ได้บอกว่าปวดท้อง') }
          ],
          dictation: ['You should drink a lot of water.', 'I have a sore throat.', 'You have to take this medicine.', 'You don’t have to come back.']
        },
        reading: {
          title: 'Healthy Habits',
          text: 'Many people want to be healthy, but they do not know how. Here is some simple advice from Dr. Park. First, you should eat fruit and vegetables every day, and you shouldn’t eat too much sugar. Second, you should drink about eight glasses of water. Third, regular exercise is important. You don’t have to run for an hour. A thirty-minute walk is enough. Fourth, you should sleep seven or eight hours every night, because tired people often get ill. If you have a fever or a bad cough, you should rest at home, and you have to see a doctor if you do not feel better after three days. Dr. Park also says that you should wash your hands often. These small habits can make a big difference to your health.',
          textTh: 'หลายคนอยากมีสุขภาพดีแต่ไม่รู้ว่าทำอย่างไร นี่คือคำแนะนำง่ายๆ จากหมอปาร์ค อย่างแรก คุณควรกินผลไม้และผักทุกวัน และไม่ควรกินน้ำตาลมากเกินไป อย่างที่สอง คุณควรดื่มน้ำประมาณแปดแก้ว อย่างที่สาม การออกกำลังกายสม่ำเสมอสำคัญ คุณไม่จำเป็นต้องวิ่งหนึ่งชั่วโมง เดินสามสิบนาทีก็พอ อย่างที่สี่ คุณควรนอนเจ็ดหรือแปดชั่วโมงทุกคืน เพราะคนที่เหนื่อยมักจะป่วย ถ้าคุณมีไข้หรือไอหนัก คุณควรพักผ่อนที่บ้าน และต้องไปพบหมอถ้าไม่ดีขึ้นหลังสามวัน หมอปาร์คยังบอกว่าคุณควรล้างมือบ่อยๆ นิสัยเล็กๆ เหล่านี้สร้างความแตกต่างใหญ่ให้สุขภาพของคุณได้',
          gist: 'Dr. Park gives simple advice for a healthy life: good food, water, exercise, sleep and washing hands.',
          tip: W('should / shouldn’t + base verb gives advice: You should drink water. You shouldn’t eat too much sugar. have to means it is necessary: You have to see a doctor. don’t have to means it is not necessary: You don’t have to run.', 'should / shouldn’t + กริยาช่องเดิม ใช้ให้คำแนะนำ: You should drink water. (คุณควรดื่มน้ำ) You shouldn’t eat too much sugar. (คุณไม่ควรกินน้ำตาลมาก) have to แปลว่า จำเป็นต้องทำ: You have to see a doctor. (คุณต้องไปหาหมอ) don’t have to แปลว่า ไม่จำเป็นต้องทำ: You don’t have to run. (คุณไม่จำเป็นต้องวิ่ง)'),
          questions: [
            { t: 'mc', q: 'Who gives the advice?', o: ['Dr. Park', 'A teacher', 'A friend', 'A nurse'], a: 0, why: W('“Here is some simple advice from Dr. Park.”', '“Here is some simple advice from Dr. Park.” (คำแนะนำง่ายๆ จากหมอปาร์ค)') },
            { t: 'mc', q: 'What should you eat every day?', o: ['Sweets', 'Fruit and vegetables', 'Fast food', 'Only rice'], a: 1, why: W('“…you should eat fruit and vegetables every day.”', '“…you should eat fruit and vegetables every day.” (ควรกินผลไม้และผักทุกวัน)') },
            { t: 'tf', q: 'You should eat a lot of sugar.', a: false, why: W('“…you shouldn’t eat too much sugar.”', '“…you shouldn’t eat too much sugar.” (ไม่ควรกินน้ำตาลมากเกินไป)') },
            { t: 'mc', q: 'How many glasses of water should you drink?', o: ['About four', 'About six', 'About eight', 'About ten'], a: 2, why: W('“…drink about eight glasses of water.”', '“…drink about eight glasses of water.” (ดื่มประมาณแปดแก้ว)') },
            { t: 'tf', q: 'You have to run for an hour every day.', a: false, why: W('“You don’t have to run for an hour. A thirty-minute walk is enough.”', '“You don’t have to run for an hour. A thirty-minute walk is enough.” (ไม่ต้องวิ่งหนึ่งชั่วโมง เดินสามสิบนาทีก็พอ)') },
            { t: 'mc', q: 'How long is enough for a walk?', o: ['Ten minutes', 'Thirty minutes', 'One hour', 'Two hours'], a: 1, why: W('“A thirty-minute walk is enough.”', '“A thirty-minute walk is enough.” (เดินสามสิบนาทีก็พอ)') },
            { t: 'mc', q: 'How many hours should you sleep?', o: ['Five or six', 'Six or seven', 'Seven or eight', 'Nine or ten'], a: 2, why: W('“…sleep seven or eight hours every night.”', '“…sleep seven or eight hours every night.” (นอนเจ็ดหรือแปดชั่วโมงทุกคืน)') },
            { t: 'mc', q: 'Why should you sleep enough?', o: ['Tired people often get ill.', 'It is cheaper.', 'Doctors say so.', 'Sleep makes you tall.'], a: 0, why: W('“…because tired people often get ill.”', '“…because tired people often get ill.” (เพราะคนที่เหนื่อยมักป่วย)') },
            { t: 'tf', q: 'You have to see a doctor if you do not feel better after three days.', a: true, why: W('“…you have to see a doctor if you do not feel better after three days.”', '“…you have to see a doctor if you do not feel better after three days.” (ต้องไปพบหมอถ้าไม่ดีขึ้นหลังสามวัน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['You should wash your hands often.', 'You should to wash your hands often.', 'You should washing your hands often.', 'You shoulds wash your hands often.'], a: 0, why: W('After “should” we use the base verb: wash.', 'หลัง “should” ใช้กริยาช่องเดิม: wash') }
          ]
        },
        writing: {
          fills: [
            { q: 'You ___ drink more water. (a good idea)', a: ['should'], why: W('“Should” gives advice.', '“should” ใช้ให้คำแนะนำ') },
            { q: "You ___ eat so much sugar. (not a good idea)", a: ["shouldn't", 'should not', 'shouldn’t'], why: W('“Shouldn’t” = should not.', '“shouldn’t” = should not (ไม่ควร)') },
            { q: 'I have ___ go to school on Monday. (it is necessary)', a: ['to'], why: W('The phrase is “have to”.', 'สำนวนคือ “have to”') },
            { q: "You don't have ___ come. It is not necessary.", a: ['to'], why: W('The phrase is “don’t have to”.', 'สำนวนคือ “don’t have to”') },
            { q: 'She has a ___ and her head hurts.', a: ['headache'], why: W('A pain in the head is a headache.', 'อาการปวดที่หัวคือ headache') },
            { q: 'Take this ___ twice a day.', a: ['medicine'], why: W('You take medicine to feel better.', 'เรากิน medicine (ยา) เพื่อให้รู้สึกดีขึ้น') },
            { q: 'He has to ___ at home today.', a: ['stay', 'rest'], why: W('After “has to” we use the base verb: stay.', 'หลัง “has to” ใช้กริยาช่องเดิม: stay') },
            { q: 'We buy medicine at the ___.', a: ['pharmacy'], why: W('A shop for medicine is a pharmacy.', 'ร้านขายยาคือ pharmacy') }
          ],
          orders: [
            { s: 'You should drink more water.', th: 'คุณควรดื่มน้ำมากขึ้น', why: W('Subject + should + base verb + …', 'ประธาน + should + กริยาช่องเดิม + …') },
            { s: "You shouldn't go to work.", th: 'คุณไม่ควรไปทำงาน', why: W('Subject + shouldn’t + base verb + …', 'ประธาน + shouldn’t + กริยาช่องเดิม + …') },
            { s: 'I have to see a doctor.', th: 'ฉันต้องไปหาหมอ', why: W('Subject + have to + base verb + …', 'ประธาน + have to + กริยาช่องเดิม + …') },
            { s: 'Do you have to take medicine?', th: 'คุณต้องกินยาไหม', why: W('Question: Do + subject + have to + base verb?', 'คำถาม: Do + ประธาน + have to + กริยาช่องเดิม?') }
          ],
          translate: [
            { th: 'คุณควรพักผ่อน', a: ['You should rest', 'You should have a rest'], why: W('ควร = should; พักผ่อน = rest.', 'ควร = should; พักผ่อน = rest') },
            { th: 'คุณไม่ควรกินน้ำตาลมาก', a: ["You shouldn't eat a lot of sugar", 'You should not eat a lot of sugar', "You shouldn't eat too much sugar", 'You should not eat too much sugar'], why: W('ไม่ควร = shouldn’t.', 'ไม่ควร = shouldn’t') },
            { th: 'ฉันต้องไปหาหมอพรุ่งนี้', a: ['I have to see a doctor tomorrow', 'I have to go to the doctor tomorrow'], why: W('ต้อง = have to.', 'ต้อง = have to') },
            { th: 'คุณไม่จำเป็นต้องกลับมาอีก', a: ["You don't have to come back", 'You do not have to come back'], why: W('ไม่จำเป็นต้อง = don’t have to.', 'ไม่จำเป็นต้อง = don’t have to') }
          ],
          free: {
            prompt: W('Write 3 pieces of advice for a friend who has a cold or a headache.', 'เขียนคำแนะนำ 3 ข้อให้เพื่อนที่เป็นหวัดหรือปวดหัว'),
            sample: 'You should rest at home. You should drink a lot of water. You shouldn’t go to work or school today.',
            checklist: [
              W('I used should or shouldn’t.', 'ฉันใช้ should หรือ shouldn’t'),
              W('I used a base verb after should.', 'ฉันใช้กริยาช่องเดิมหลัง should'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['You should drink more water.', 'I have a headache.', 'You shouldn’t go to work today.', 'I have to see a doctor.', 'I have an appointment at ten.'],
          question: { q: 'What do you do to stay healthy?', sample: 'I walk every day and I drink a lot of water.' }
        }
      },

      /* ================= Unit 5 ================= */
      {
        id: 'a2u5', title: 'Plans & Future', grammar: 'going to / will',
        brief: {
          vocab: {
            goal: W('Learn 12 words for plans, hopes and the future.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับแผน ความหวัง และอนาคต'),
            points: [
              W('Words for thinking ahead: plan, decide, hope, dream, prepare.', 'คำสำหรับคิดล่วงหน้า: plan (แผน), decide (ตัดสินใจ), hope (หวัง), dream (ความฝัน), prepare (เตรียม)'),
              W('How sure are you? maybe (not sure) · probably (quite sure).', 'แน่ใจแค่ไหน: maybe (ไม่แน่ใจ) · probably (ค่อนข้างแน่ใจ)')
            ]
          },
          listening: {
            goal: W('Understand two friends talking about their weekend plans.', 'เข้าใจเพื่อนสองคนที่คุยเรื่องแผนวันหยุด'),
            points: [
              W('Listen for “going to” (a plan) and “will” (a decision or a guess).', 'ฟัง “going to” (แผนที่คิดไว้) และ “will” (การตัดสินใจหรือการคาดเดา)'),
              W('Listen for places and times.', 'ฟังสถานที่และเวลา')
            ]
          },
          reading: {
            goal: W('Read a text about summer plans (about 135 words).', 'อ่านบทความเกี่ยวกับแผนช่วงฤดูร้อน (ประมาณ 135 คำ)'),
            points: [
              W('Text structure: (1) main idea, (2) the plans in time order, (3) another person’s plan, (4) a dream for the future.', 'โครงสร้าง: (1) ใจความหลัก (2) แผนเรียงตามเวลา (3) แผนของอีกคน (4) ความฝันในอนาคต'),
              W('Notice words like first, then, next, in the future.', 'สังเกตคำเช่น first, then, next, in the future')
            ]
          },
          writing: {
            goal: W('Write about plans and predictions with going to and will.', 'เขียนเรื่องแผนและการคาดการณ์ด้วย going to และ will'),
            points: [
              W('going to = a plan: I am going to visit my aunt. (am / is / are + going to + base verb)', 'going to = แผนที่คิดไว้: I am going to visit my aunt. (am / is / are + going to + กริยาช่องเดิม)'),
              W('will = a prediction, a promise or a quick decision: It will rain. I will call you.', 'will = การคาดการณ์ คำสัญญา หรือการตัดสินใจทันที: It will rain. (ฝนจะตก) I will call you. (ฉันจะโทรหา)'),
              W('Use “going to” when you can already see it: Look at the clouds! It is going to rain.', 'ใช้ “going to” เมื่อเห็นสัญญาณอยู่แล้ว: Look at the clouds! It is going to rain.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about your plans and make promises.', 'พูดเรื่องแผนของคุณและให้คำสัญญา'),
            points: [
              W('Say “going to” quickly: “gonna” is common in speech.', 'พูด “going to” เร็วๆ: คนมักพูดเป็น “gonna”'),
              W('Say “I’ll” for “I will”: I’ll call you.', 'พูด “I’ll” แทน “I will”: I’ll call you.')
            ]
          }
        },
        vocab: [
          { w: 'plan', th: 'แผน แผนการ', en: 'an idea of what you will do', e: '📝', ex: 'What is your plan for the weekend?', exTh: 'แผนของคุณสำหรับสุดสัปดาห์คืออะไร' },
          { w: 'future', th: 'อนาคต', en: 'the time that will come', e: '🔭', ex: 'In the future, I want to travel the world.', exTh: 'ในอนาคตฉันอยากเดินทางไปทั่วโลก' },
          { w: 'decide', th: 'ตัดสินใจ', en: 'to choose what to do', e: '🤔', ex: 'I cannot decide what to wear.', exTh: 'ฉันตัดสินใจไม่ได้ว่าจะใส่อะไร' },
          { w: 'hope', th: 'หวัง', en: 'to want something good to happen', e: '🤞', ex: 'I hope the weather is nice tomorrow.', exTh: 'ฉันหวังว่าพรุ่งนี้อากาศจะดี' },
          { w: 'prepare', th: 'เตรียม', en: 'to get ready for something', e: '🎒', ex: 'We need to prepare for the exam.', exTh: 'เราต้องเตรียมตัวสำหรับการสอบ' },
          { w: 'dream', th: 'ความฝัน ฝัน', en: 'something you very much want to do or have', e: '🌠', ex: 'My dream is to become a pilot.', exTh: 'ความฝันของฉันคือการเป็นนักบิน' },
          { w: 'soon', th: 'เร็วๆ นี้ ในไม่ช้า', en: 'in a short time from now', e: '🔜', ex: 'The film will start soon.', exTh: 'หนังจะเริ่มในไม่ช้า' },
          { w: 'maybe', th: 'บางที อาจจะ', en: 'perhaps; not sure', e: '🤷', ex: 'Maybe we will go to the beach.', exTh: 'บางทีเราอาจไปชายหาด' },
          { w: 'probably', th: 'น่าจะ คงจะ', en: 'quite sure; very likely', e: '👍', ex: 'It will probably rain tomorrow.', exTh: 'พรุ่งนี้ฝนน่าจะตก' },
          { w: 'promise', th: 'สัญญา คำสัญญา', en: 'to say that you will definitely do something', e: '🤝', ex: 'I promise I will call you.', exTh: 'ฉันสัญญาว่าจะโทรหาคุณ' },
          { w: 'invite', th: 'เชิญ', en: 'to ask someone to come to an event', e: '💌', ex: 'I want to invite you to my party.', exTh: 'ฉันอยากเชิญคุณมางานปาร์ตี้ของฉัน' },
          { w: 'party', th: 'งานปาร์ตี้', en: 'an event where people meet to enjoy themselves', e: '🥳', ex: 'We are having a party on Saturday.', exTh: 'เราจะจัดงานปาร์ตี้วันเสาร์' }
        ],
        listening: {
          title: 'Weekend Plans',
          text: 'Anna: What are you going to do this weekend, Ben?\nBen: I’m going to visit my grandparents. They live by the sea. What about you?\nAnna: I’m not sure. Maybe I’ll stay home. It will probably rain, so I’m going to watch some films.\nBen: Why don’t you come with me? My grandmother will cook a big dinner.\nAnna: That sounds great! I’ll ask my mother. I’ll call you tonight.\nBen: OK. We’re going to leave at eight on Saturday.',
          textTh: 'แอนนา: เบน สุดสัปดาห์นี้เธอจะทำอะไร\nเบน: ฉันจะไปเยี่ยมปู่ย่า/ตายาย ท่านอยู่ริมทะเล แล้วเธอล่ะ\nแอนนา: ยังไม่แน่ใจ บางทีฉันอาจอยู่บ้าน ฝนน่าจะตก ฉันก็เลยจะดูหนัง\nเบน: ทำไมเธอไม่มากับฉันล่ะ คุณยายจะทำอาหารเย็นมื้อใหญ่\nแอนนา: น่าสนใจจัง! ฉันจะขอแม่ก่อน แล้วจะโทรหาเธอคืนนี้\nเบน: โอเค เราจะออกเดินทางตอนแปดโมงวันเสาร์',
          gist: 'Ben is going to visit his grandparents. Anna is not sure about her plans, so Ben invites her to come.',
          questions: [
            { t: 'mc', q: 'What is Ben going to do at the weekend?', o: ['Visit his grandparents', 'Watch films', 'Go shopping', 'Stay home'], a: 0, why: W('“I’m going to visit my grandparents.”', '“I’m going to visit my grandparents.” (ฉันจะไปเยี่ยมปู่ย่า/ตายาย)') },
            { t: 'mc', q: 'Where do his grandparents live?', o: ['In the mountains', 'By the sea', 'In a big city', 'On a farm'], a: 1, why: W('“They live by the sea.”', '“They live by the sea.” (ท่านอยู่ริมทะเล)') },
            { t: 'mc', q: 'What is Anna’s plan?', o: ['Maybe stay home and watch films', 'Visit a friend', 'Go to the beach', 'Study'], a: 0, why: W('“Maybe I’ll stay home … I’m going to watch some films.”', '“Maybe I’ll stay home … I’m going to watch some films.” (บางทีอยู่บ้านและดูหนัง)') },
            { t: 'mc', q: 'Why does Anna want to watch films?', o: ['It will probably rain.', 'She is tired.', 'She has no money.', 'She is ill.'], a: 0, why: W('“It will probably rain, so I’m going to watch some films.”', '“It will probably rain, so I’m going to watch some films.” (ฝนน่าจะตกจึงจะดูหนัง)') },
            { t: 'tf', q: 'Anna is sure about her plans.', a: false, why: W('She says “I’m not sure.”', 'เธอพูดว่า “I’m not sure.” (ยังไม่แน่ใจ)') },
            { t: 'mc', q: 'What will Ben’s grandmother do?', o: ['Cook a big dinner', 'Drive them to the sea', 'Buy new clothes', 'Visit them'], a: 0, why: W('“My grandmother will cook a big dinner.”', '“My grandmother will cook a big dinner.” (คุณยายจะทำอาหารเย็นมื้อใหญ่)') },
            { t: 'tf', q: 'Anna thinks Ben’s idea is good.', a: true, why: W('She says “That sounds great!”', 'เธอพูดว่า “That sounds great!” (น่าสนใจจัง)') },
            { t: 'mc', q: 'What will Anna do tonight?', o: ['Call Ben', 'Go out', 'Visit her mother', 'Cook dinner'], a: 0, why: W('“I’ll call you tonight.”', '“I’ll call you tonight.” (ฉันจะโทรหาเธอคืนนี้)') },
            { t: 'mc', q: 'When are they going to leave?', o: ['At eight on Saturday', 'At nine on Sunday', 'At six on Friday', 'At noon on Saturday'], a: 0, why: W('“We’re going to leave at eight on Saturday.”', '“We’re going to leave at eight on Saturday.” (เราจะออกเดินทางตอนแปดโมงวันเสาร์)') },
            { t: 'tf', q: 'Ben is going to visit his friends.', a: false, why: W('He is going to visit his grandparents.', 'เขาจะไปเยี่ยมปู่ย่า/ตายาย ไม่ใช่เพื่อน') }
          ],
          dictation: ['I am going to visit my grandparents.', 'It will probably rain tomorrow.', 'I will call you tonight.', 'We are going to leave at eight.']
        },
        reading: {
          title: 'My Plans for the Summer',
          text: 'This summer I have big plans. First, I am going to finish my English course in July. I will take the exam, and I hope I will pass it! Then I am going to travel to the north with my cousin. We are going to stay in a small hotel near the mountains, and we will probably go hiking every day. I am also going to learn to swim, because I want to join a swimming club in the autumn. My brother is not going to come with us. He is going to work in a café and save money for a new bike. In the future, I would like to study abroad. It is only a dream now, but I promise myself that I will work hard. Maybe next year my dream will come true.',
          textTh: 'ฤดูร้อนนี้ฉันมีแผนใหญ่ อย่างแรก ฉันจะเรียนคอร์สภาษาอังกฤษให้จบในเดือนกรกฎาคม ฉันจะสอบ และหวังว่าจะสอบผ่าน! จากนั้นฉันจะเดินทางไปภาคเหนือกับลูกพี่ลูกน้อง เราจะพักในโรงแรมเล็กๆ ใกล้ภูเขา และน่าจะไปเดินป่าทุกวัน ฉันยังจะเรียนว่ายน้ำด้วย เพราะอยากเข้าชมรมว่ายน้ำในฤดูใบไม้ร่วง พี่/น้องชายของฉันจะไม่ไปกับเรา เขาจะทำงานในร้านกาแฟและเก็บเงินซื้อจักรยานคันใหม่ ในอนาคต ฉันอยากไปเรียนต่อต่างประเทศ ตอนนี้ยังเป็นแค่ความฝัน แต่ฉันสัญญากับตัวเองว่าจะตั้งใจทำงานหนัก บางทีปีหน้าความฝันของฉันอาจเป็นจริง',
          gist: 'The writer has plans for the summer: finish a course, travel north, learn to swim. The long-term dream is to study abroad.',
          tip: W('going to = a plan you already made: I am going to learn to swim. will = a hope, a guess or a promise: I will pass the exam. It will probably rain. Use “not going to” or “will not” for the negative.', 'going to = แผนที่คิดไว้แล้ว: I am going to learn to swim. (ฉันจะเรียนว่ายน้ำ) will = ความหวัง การคาดเดา หรือคำสัญญา: I will pass the exam. (ฉันจะสอบผ่าน) It will probably rain. (ฝนน่าจะตก) ปฏิเสธใช้ “not going to” หรือ “will not”'),
          questions: [
            { t: 'mc', q: 'What is the writer going to finish in July?', o: ['A swimming course', 'An English course', 'A job', 'A book'], a: 1, why: W('“I am going to finish my English course in July.”', '“I am going to finish my English course in July.” (จะเรียนคอร์สภาษาอังกฤษให้จบในเดือนกรกฎาคม)') },
            { t: 'mc', q: 'What does the writer hope?', o: ['To pass the exam', 'To win a prize', 'To buy a bike', 'To move abroad now'], a: 0, why: W('“I will take the exam, and I hope I will pass it!”', '“I will take the exam, and I hope I will pass it!” (หวังว่าจะสอบผ่าน)') },
            { t: 'mc', q: 'Who is the writer going to travel with?', o: ['A cousin', 'A brother', 'A teacher', 'A friend'], a: 0, why: W('“…travel to the north with my cousin.”', '“…travel to the north with my cousin.” (เดินทางไปภาคเหนือกับลูกพี่ลูกน้อง)') },
            { t: 'mc', q: 'Where are they going to stay?', o: ['In a small hotel near the mountains', 'In a tent', 'With family', 'In a big city hotel'], a: 0, why: W('“We are going to stay in a small hotel near the mountains.”', '“We are going to stay in a small hotel near the mountains.” (พักในโรงแรมเล็กๆ ใกล้ภูเขา)') },
            { t: 'tf', q: 'They will probably go hiking every day.', a: true, why: W('“…we will probably go hiking every day.”', '“…we will probably go hiking every day.” (น่าจะไปเดินป่าทุกวัน)') },
            { t: 'mc', q: 'Why is the writer going to learn to swim?', o: ['To join a swimming club', 'To get a job', 'For a holiday', 'For the exam'], a: 0, why: W('“…because I want to join a swimming club in the autumn.”', '“…because I want to join a swimming club in the autumn.” (เพราะอยากเข้าชมรมว่ายน้ำ)') },
            { t: 'tf', q: 'The writer’s brother is going to travel with them.', a: false, why: W('“My brother is not going to come with us.”', '“My brother is not going to come with us.” (พี่/น้องชายจะไม่ไปด้วย)') },
            { t: 'mc', q: 'What is the brother going to do?', o: ['Work in a café', 'Study', 'Learn to swim', 'Stay at home'], a: 0, why: W('“He is going to work in a café and save money for a new bike.”', '“He is going to work in a café and save money for a new bike.” (จะทำงานในร้านกาแฟและเก็บเงินซื้อจักรยาน)') },
            { t: 'mc', q: 'What is the writer’s dream?', o: ['To study abroad', 'To be a swimmer', 'To own a café', 'To live in the north'], a: 0, why: W('“I would like to study abroad. It is only a dream now.”', '“I would like to study abroad. It is only a dream now.” (อยากเรียนต่อต่างประเทศ ตอนนี้เป็นแค่ความฝัน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['My brother is not going to come.', 'My brother not going to come.', 'My brother is not going come.', 'My brother does not going to come.'], a: 0, why: W('Negative: is not going to + base verb.', 'ปฏิเสธ: is not going to + กริยาช่องเดิม') }
          ]
        },
        writing: {
          fills: [
            { q: 'I am ___ to visit my aunt on Sunday.', a: ['going'], why: W('Plan: am + going to + base verb.', 'แผน: am + going to + กริยาช่องเดิม') },
            { q: 'It ___ probably rain tomorrow.', a: ['will'], why: W('A prediction: will + base verb.', 'การคาดการณ์: will + กริยาช่องเดิม') },
            { q: 'We ___ going to have a party.', a: ['are'], why: W('“We” goes with “are”.', '“we” ใช้กับ “are”') },
            { q: 'She is going ___ buy a new phone.', a: ['to'], why: W('The phrase is “going to”.', 'สำนวนคือ “going to”') },
            { q: 'I think he ___ pass the exam.', a: ['will'], why: W('An opinion about the future: will.', 'ความเห็นเกี่ยวกับอนาคต: will') },
            { q: 'They are not ___ to come.', a: ['going'], why: W('Negative: are not going to.', 'ปฏิเสธ: are not going to') },
            { q: 'Look at the clouds! It is ___ to rain.', a: ['going'], why: W('You can see the signs now: going to.', 'เห็นสัญญาณอยู่ตอนนี้: going to') },
            { q: 'I promise I ___ call you tonight.', a: ['will'], why: W('A promise: will.', 'คำสัญญา: will') }
          ],
          orders: [
            { s: 'What are you going to do tomorrow?', th: 'พรุ่งนี้คุณจะทำอะไร', why: W('Question: What + are + you + going to + base verb?', 'คำถาม: What + are + you + going to + กริยาช่องเดิม?') },
            { s: 'I am going to visit my aunt.', th: 'ฉันจะไปเยี่ยมคุณป้า', why: W('Subject + am + going to + base verb + …', 'ประธาน + am + going to + กริยาช่องเดิม + …') },
            { s: 'It will probably rain tomorrow.', th: 'พรุ่งนี้ฝนน่าจะตก', why: W('“Probably” goes between will and the verb.', '“probably” อยู่ระหว่าง will กับกริยา') },
            { s: 'I will call you tonight.', th: 'ฉันจะโทรหาคุณคืนนี้', why: W('Subject + will + base verb + …', 'ประธาน + will + กริยาช่องเดิม + …') }
          ],
          translate: [
            { th: 'พรุ่งนี้ฉันจะไปเยี่ยมคุณยาย', a: ['I am going to visit my grandmother tomorrow', "I'm going to visit my grandmother tomorrow", 'Tomorrow I am going to visit my grandmother'], why: W('A plan: am going to + visit.', 'แผน: am going to + visit') },
            { th: 'พรุ่งนี้ฝนคงจะตก', a: ['It will probably rain tomorrow', 'Tomorrow it will probably rain'], why: W('คงจะ = will probably.', 'คงจะ = will probably') },
            { th: 'ฉันสัญญาว่าฉันจะโทรหาคุณ', a: ['I promise I will call you', "I promise I'll call you"], why: W('A promise: I will.', 'คำสัญญา: I will') },
            { th: 'สุดสัปดาห์นี้คุณจะทำอะไร', a: ['What are you going to do this weekend'], why: W('Question: What are you going to do …?', 'คำถาม: What are you going to do …?') }
          ],
          free: {
            prompt: W('Write 3 sentences about your plans for next weekend. Use going to or will.', 'เขียน 3 ประโยคเกี่ยวกับแผนของคุณสำหรับสุดสัปดาห์หน้า ใช้ going to หรือ will'),
            sample: 'I am going to visit my cousin on Saturday. We will probably go to the cinema. On Sunday I am going to stay at home.',
            checklist: [
              W('I used going to for a plan.', 'ฉันใช้ going to กับแผน'),
              W('I used will or probably for a guess.', 'ฉันใช้ will หรือ probably กับการคาดเดา'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['What are you going to do tomorrow?', 'I am going to visit my aunt.', 'It will probably rain.', 'I will call you tonight.', 'We are going to have a party.'],
          question: { q: 'What are you going to do this weekend?', sample: 'I am going to stay at home and watch a film.' }
        }
      },

      /* ================= Unit 6 ================= */
      {
        id: 'a2u6', title: 'At a Restaurant', grammar: 'much / many, ordering',
        brief: {
          vocab: {
            goal: W('Learn 12 words for eating out.', 'เรียนคำศัพท์ 12 คำสำหรับการกินอาหารนอกบ้าน'),
            points: [
              W('A meal: starter → main course → dessert. Then ask for the bill.', 'มื้ออาหาร: starter (อาหารเรียกน้ำย่อย) → main course (จานหลัก) → dessert (ของหวาน) แล้วขอ bill (บิล)'),
              W('Describe food: delicious, spicy, fresh.', 'บรรยายอาหาร: delicious (อร่อย), spicy (เผ็ด), fresh (สด)')
            ]
          },
          listening: {
            goal: W('Understand a conversation between a waiter and two guests.', 'เข้าใจบทสนทนาระหว่างพนักงานเสิร์ฟกับแขกสองคน'),
            points: [
              W('Listen for orders: “I’d like …”.', 'ฟังการสั่งอาหาร: “I’d like …”'),
              W('Listen for “how much” and “how many” questions and the answers.', 'ฟังคำถาม “how much” และ “how many” และคำตอบ')
            ]
          },
          reading: {
            goal: W('Read a text about a family dinner at a restaurant (about 135 words).', 'อ่านบทความเกี่ยวกับมื้อเย็นของครอบครัวที่ร้านอาหาร (ประมาณ 135 คำ)'),
            points: [
              W('Text structure: (1) arrival, (2) ordering, (3) the meal, (4) paying and leaving.', 'โครงสร้าง: (1) มาถึง (2) สั่งอาหาร (3) การกิน (4) จ่ายเงินและกลับ'),
              W('Find who ordered what.', 'หาว่าใครสั่งอะไร')
            ]
          },
          writing: {
            goal: W('Order food politely and use much / many.', 'สั่งอาหารอย่างสุภาพและใช้ much / many'),
            points: [
              W('many + countable nouns: How many eggs? There are not many people.', 'many + คำนามนับได้: How many eggs? (ไข่กี่ฟอง) There are not many people. (มีคนไม่มาก)'),
              W('much + uncountable nouns: How much water? There is not much milk.', 'much + คำนามนับไม่ได้: How much water? (น้ำเท่าไหร่) There is not much milk. (มีนมไม่มาก)'),
              W('Polite orders: I’d like the soup, please. Could we have the bill, please?', 'การสั่งอย่างสุภาพ: I’d like the soup, please. (ขอซุปหน่อย) Could we have the bill, please? (ขอบิลหน่อยได้ไหม)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Order food and ask for things politely.', 'สั่งอาหารและขอสิ่งของอย่างสุภาพ'),
            points: [
              W('Use a polite voice and “please”.', 'ใช้น้ำเสียงสุภาพและพูด “please”'),
              W('Raise your voice at the end of questions: Could we have the bill?', 'เสียงสูงขึ้นท้ายคำถาม: Could we have the bill?')
            ]
          }
        },
        vocab: [
          { w: 'menu', th: 'เมนู รายการอาหาร', en: 'a list of food you can order', e: '📋', ex: 'Can I see the menu, please?', exTh: 'ขอดูเมนูหน่อยได้ไหม' },
          { w: 'order', th: 'สั่ง สั่งอาหาร', en: 'to ask for food or drink in a restaurant', e: '🛎️', ex: 'Are you ready to order?', exTh: 'พร้อมสั่งอาหารหรือยัง' },
          { w: 'bill', th: 'ใบเสร็จ บิลค่าอาหาร', en: 'a paper that shows how much you must pay', e: '🧾', ex: 'Could we have the bill, please?', exTh: 'ขอบิลหน่อยได้ไหม' },
          { w: 'tip', th: 'ทิป', en: 'extra money you give to a waiter', e: '💰', ex: 'We left a small tip for the waiter.', exTh: 'เราทิ้งทิปเล็กน้อยให้พนักงานเสิร์ฟ' },
          { w: 'starter', th: 'อาหารเรียกน้ำย่อย', en: 'a small dish before the main course', e: '🥣', ex: 'I will have soup as a starter.', exTh: 'ฉันขอซุปเป็นอาหารเรียกน้ำย่อย' },
          { w: 'dessert', th: 'ของหวาน', en: 'something sweet at the end of a meal', e: '🍰', ex: 'Would you like some dessert?', exTh: 'รับของหวานไหม' },
          { w: 'vegetarian', th: 'มังสวิรัติ', en: 'a person who does not eat meat', e: '🥦', ex: 'I am vegetarian, so I do not eat meat.', exTh: 'ฉันกินมังสวิรัติ ฉันจึงไม่กินเนื้อสัตว์' },
          { w: 'delicious', th: 'อร่อย', en: 'tasting very good', e: '😋', ex: 'The soup was delicious.', exTh: 'ซุปอร่อยมาก' },
          { w: 'spicy', th: 'เผ็ด', en: 'with a hot taste from chilli', e: '🌶️', ex: 'This curry is too spicy for me.', exTh: 'แกงนี้เผ็ดเกินไปสำหรับฉัน' },
          { w: 'fresh', th: 'สด ใหม่', en: 'new and not old; just made or picked', e: '🥬', ex: 'The fish is very fresh today.', exTh: 'วันนี้ปลาสดมาก' },
          { w: 'reservation', th: 'การจองโต๊ะ', en: 'an arrangement to keep a table for you', e: '📞', ex: 'I have a reservation for two at seven.', exTh: 'ฉันจองโต๊ะสำหรับสองคนไว้ตอนหนึ่งทุ่ม' },
          { w: 'plate', th: 'จาน', en: 'a flat dish that you put food on', e: '🍽️', ex: 'Please put the rice on my plate.', exTh: 'ช่วยตักข้าวใส่จานของฉันหน่อย' }
        ],
        listening: {
          title: 'A Table for Two',
          text: 'Waiter: Good evening. Do you have a reservation?\nMr Green: Yes, a table for two under Green.\nWaiter: This way, please. Here is the menu. Are you ready to order?\nMrs Green: Yes. I’d like the vegetable soup as a starter. I’m vegetarian.\nMr Green: And I’d like the chicken, please. Is it spicy?\nWaiter: Not very. It comes with rice. How much rice would you like?\nMr Green: Not much, thank you. And how many pieces of chicken are there?\nWaiter: There are four pieces.\nMr Green: That’s fine.',
          textTh: 'พนักงาน: สวัสดีตอนเย็นครับ จองไว้หรือเปล่าครับ\nคุณกรีน: จองครับ โต๊ะสำหรับสองที่ ใช้ชื่อกรีน\nพนักงาน: ทางนี้ครับ นี่คือเมนู พร้อมสั่งหรือยังครับ\nคุณนายกรีน: พร้อมค่ะ ฉันขอซุปผักเป็นอาหารเรียกน้ำย่อย ฉันกินมังสวิรัติค่ะ\nคุณกรีน: ส่วนผมขอไก่ครับ เผ็ดไหมครับ\nพนักงาน: ไม่ค่อยเผ็ดครับ เสิร์ฟพร้อมข้าว รับข้าวเท่าไหร่ครับ\nคุณกรีน: ไม่มากครับ ขอบคุณ แล้วไก่มีกี่ชิ้นครับ\nพนักงาน: มีสี่ชิ้นครับ\nคุณกรีน: ได้ครับ',
          gist: 'Mr and Mrs Green order food. She is vegetarian and has soup; he orders chicken with a small plate of rice.',
          questions: [
            { t: 'mc', q: 'How many people is the reservation for?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('“A table for two under Green.”', '“a table for two under Green” (โต๊ะสำหรับสองคน ชื่อกรีน)') },
            { t: 'mc', q: 'What name is the reservation under?', o: ['Brown', 'Green', 'White', 'Black'], a: 1, why: W('“…under Green.”', '“…under Green.” (ใช้ชื่อกรีน)') },
            { t: 'tf', q: 'Mrs Green is vegetarian.', a: true, why: W('“I’m vegetarian.” Mrs Green says it.', 'คุณนายกรีนพูดว่า “I’m vegetarian.” (ฉันกินมังสวิรัติ)') },
            { t: 'mc', q: 'What does Mrs Green order as a starter?', o: ['Chicken', 'Vegetable soup', 'Fish', 'A salad'], a: 1, why: W('“I’d like the vegetable soup as a starter.”', '“I’d like the vegetable soup as a starter.” (ขอซุปผักเป็นอาหารเรียกน้ำย่อย)') },
            { t: 'mc', q: 'What does Mr Green order?', o: ['Fish', 'Chicken', 'Soup', 'Rice only'], a: 1, why: W('“I’d like the chicken, please.”', '“I’d like the chicken, please.” (ขอไก่)') },
            { t: 'mc', q: 'Is the chicken spicy?', o: ['Very spicy', 'Not very spicy', 'Not spicy at all', 'We do not know'], a: 1, why: W('The waiter says “Not very.”', 'พนักงานตอบว่า “Not very.” (ไม่ค่อยเผ็ด)') },
            { t: 'mc', q: 'How much rice does Mr Green want?', o: ['A lot', 'Not much', 'Two plates', 'None'], a: 1, why: W('“Not much, thank you.”', '“Not much, thank you.” (ไม่มาก ขอบคุณ)') },
            { t: 'mc', q: 'How many pieces of chicken are there?', o: ['Two', 'Three', 'Four', 'Five'], a: 2, why: W('“There are four pieces.”', '“There are four pieces.” (มีสี่ชิ้น)') },
            { t: 'tf', q: 'Mr Green is vegetarian.', a: false, why: W('Mrs Green is vegetarian. Mr Green orders chicken.', 'คุณนายกรีนเป็นมังสวิรัติ ส่วนคุณกรีนสั่งไก่') },
            { t: 'tf', q: 'The waiter gives them the menu.', a: true, why: W('“Here is the menu.”', '“Here is the menu.” (นี่คือเมนู)') }
          ],
          dictation: ['I have a reservation for two.', 'Could we have the bill, please?', 'How much rice would you like?', 'There are not many people here.']
        },
        reading: {
          title: 'Dinner at Luigi’s',
          text: 'On Saturday evening Mia and her parents went to a new restaurant called Luigi’s. They did not have a reservation, but the waiter found a table by the window. The menu was long, and there were too many choices! Mia’s father ordered a pizza and asked for not much cheese. Her mother, who is vegetarian, had a big salad. Mia did not eat much, so she chose a small plate of pasta. The food was delicious, and the pasta sauce was a little spicy. For dessert they shared one chocolate cake because they already had too much food. When they asked for the bill, the waiter was very friendly. They left a small tip. Mia’s mother said, “We must come back soon.”',
          textTh: 'เย็นวันเสาร์มีย์และพ่อแม่ไปร้านอาหารใหม่ชื่อลุยจี พวกเขาไม่ได้จองไว้ แต่พนักงานหาโต๊ะริมหน้าต่างให้ได้ เมนูยาวมาก และมีตัวเลือกมากเกินไป! พ่อของมีย์สั่งพิซซ่าและขอชีสไม่มาก แม่ซึ่งกินมังสวิรัติสั่งสลัดจานใหญ่ มีย์กินไม่มาก เธอจึงเลือกพาสต้าจานเล็ก อาหารอร่อยและซอสพาสต้าเผ็ดนิดหน่อย ของหวานพวกเขาแบ่งเค้กช็อกโกแลตกันหนึ่งชิ้นเพราะอาหารมากเกินไปแล้ว ตอนขอบิลพนักงานเป็นมิตรมาก พวกเขาทิ้งทิปเล็กน้อย แม่ของมีย์พูดว่า “เราต้องกลับมาอีกเร็วๆ นะ”',
          gist: 'Mia and her parents have dinner at a new restaurant. Everyone orders something different and they share a cake.',
          tip: W('many + countable nouns: too many choices, not many people. much + uncountable nouns: not much cheese, too much food. In questions: How many eggs? How much milk?', 'many + คำนามนับได้: too many choices (ตัวเลือกมากเกินไป), not many people (คนไม่มาก) much + คำนามนับไม่ได้: not much cheese (ชีสไม่มาก), too much food (อาหารมากเกินไป) ในคำถาม: How many eggs? (ไข่กี่ฟอง) How much milk? (นมเท่าไหร่)'),
          questions: [
            { t: 'mc', q: 'When did the family go to the restaurant?', o: ['On Saturday evening', 'On Sunday morning', 'On Friday night', 'On Monday'], a: 0, why: W('“On Saturday evening…”', '“On Saturday evening…” (เย็นวันเสาร์)') },
            { t: 'tf', q: 'They had a reservation.', a: false, why: W('“They did not have a reservation.”', '“They did not have a reservation.” (พวกเขาไม่ได้จองไว้)') },
            { t: 'mc', q: 'Where was their table?', o: ['By the window', 'Near the door', 'In the garden', 'In the kitchen'], a: 0, why: W('“…found a table by the window.”', '“…found a table by the window.” (หาโต๊ะริมหน้าต่างให้)') },
            { t: 'mc', q: 'What was the problem with the menu?', o: ['It was too long with too many choices.', 'It was very expensive.', 'It was in another language.', 'It was too short.'], a: 0, why: W('“The menu was long, and there were too many choices!”', '“The menu was long, and there were too many choices!” (เมนูยาว มีตัวเลือกมากเกินไป)') },
            { t: 'mc', q: 'What did Mia’s father order?', o: ['A pizza', 'A salad', 'Pasta', 'Soup'], a: 0, why: W('“Mia’s father ordered a pizza.”', '“Mia’s father ordered a pizza.” (พ่อของมีย์สั่งพิซซ่า)') },
            { t: 'mc', q: 'What did Mia’s mother have?', o: ['A big salad', 'A pizza', 'Chicken', 'Fish'], a: 0, why: W('She is vegetarian and had “a big salad”.', 'แม่กินมังสวิรัติและสั่ง “a big salad” (สลัดจานใหญ่)') },
            { t: 'mc', q: 'Why did Mia choose a small plate of pasta?', o: ['She did not eat much.', 'She did not like pasta.', 'It was cheap.', 'The waiter said so.'], a: 0, why: W('“Mia did not eat much, so she chose a small plate of pasta.”', '“Mia did not eat much, so she chose a small plate of pasta.” (มีย์กินไม่มาก จึงเลือกจานเล็ก)') },
            { t: 'tf', q: 'The pasta sauce was a little spicy.', a: true, why: W('“…the pasta sauce was a little spicy.”', '“…the pasta sauce was a little spicy.” (ซอสเผ็ดนิดหน่อย)') },
            { t: 'mc', q: 'Why did they share one cake?', o: ['They already had too much food.', 'The cake was cheap.', 'The cake was small.', 'They did not like cake.'], a: 0, why: W('“…because they already had too much food.”', '“…because they already had too much food.” (เพราะมีอาหารมากเกินไปแล้ว)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['There was too much food.', 'There was too many food.', 'There were too much food.', 'There was too many foods.'], a: 0, why: W('“Food” is uncountable, so we use “much”.', '“food” นับไม่ได้ จึงใช้ “much”') }
          ]
        },
        writing: {
          fills: [
            { q: 'How ___ water do you drink? (uncountable)', a: ['much'], why: W('Water is uncountable: how much.', 'น้ำนับไม่ได้: how much') },
            { q: 'How ___ eggs do you need? (countable)', a: ['many'], why: W('Eggs are countable: how many.', 'ไข่นับได้: how many') },
            { q: 'There isn’t ___ milk left.', a: ['much', 'any'], why: W('Milk is uncountable: not much.', 'นมนับไม่ได้: not much') },
            { q: 'We don’t have ___ chairs.', a: ['many', 'any'], why: W('Chairs are countable: not many.', 'เก้าอี้นับได้: not many') },
            { q: 'I’d ___ the soup, please.', a: ['like'], why: W('“I’d like” = I would like. A polite order.', '“I’d like” = I would like ใช้สั่งอย่างสุภาพ') },
            { q: 'Could we have the ___, please? (to pay)', a: ['bill'], why: W('You ask for the bill when you want to pay.', 'เราขอ bill เมื่อจะจ่ายเงิน') },
            { q: 'I am ___. I do not eat meat.', a: ['vegetarian'], why: W('A person who does not eat meat is vegetarian.', 'คนที่ไม่กินเนื้อสัตว์คือ vegetarian') },
            { q: 'This soup is ___. I love it! (very good)', a: ['delicious'], why: W('Very good food is delicious.', 'อาหารที่อร่อยมากคือ delicious') }
          ],
          orders: [
            { s: 'I would like the soup, please.', th: 'ขอซุปหน่อย', why: W('Polite order: I would like + food + please.', 'สั่งอย่างสุภาพ: I would like + อาหาร + please') },
            { s: 'How much does it cost?', th: 'ราคาเท่าไหร่', why: W('Question: How much + does + it + cost?', 'คำถาม: How much + does + it + cost?') },
            { s: 'Could we have the bill, please?', th: 'ขอบิลหน่อยได้ไหม', why: W('Polite request: Could we have + thing + please?', 'ขออย่างสุภาพ: Could we have + สิ่งของ + please?') },
            { s: 'There are not many people here.', th: 'ที่นี่มีคนไม่มาก', why: W('“Not many” goes with countable nouns: people.', '“not many” ใช้กับคำนามนับได้: people') }
          ],
          translate: [
            { th: 'ฉันขอซุปหน่อย', a: ['I would like some soup, please', "I'd like some soup, please", 'I would like the soup, please', "I'd like the soup, please"], why: W('ขอ (order) = I’d like.', 'ขอ (สั่งอาหาร) = I’d like') },
            { th: 'คุณดื่มน้ำเท่าไหร่', a: ['How much water do you drink'], why: W('Water is uncountable: How much.', 'น้ำนับไม่ได้: How much') },
            { th: 'ในห้องมีคนไม่มาก', a: ['There are not many people in the room', "There aren't many people in the room"], why: W('People are countable: not many.', 'คนนับได้: not many') },
            { th: 'ขอบิลหน่อยครับ', a: ['Could we have the bill, please', 'Could I have the bill, please', 'Can I have the bill, please', 'Can we have the bill, please'], why: W('A polite request with Could / Can.', 'การขออย่างสุภาพด้วย Could / Can') }
          ],
          free: {
            prompt: W('Write 3 sentences. Order a meal at a restaurant politely.', 'เขียน 3 ประโยค สั่งอาหารที่ร้านอย่างสุภาพ'),
            sample: 'Good evening. I’d like the soup as a starter, please. Could we have some water? How much is the chicken?',
            checklist: [
              W('I used I’d like or Could we have.', 'ฉันใช้ I’d like หรือ Could we have'),
              W('I used please.', 'ฉันใช้ please'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop or a question mark.', 'ทุกประโยคจบด้วยจุดหรือเครื่องหมายคำถาม')
            ]
          }
        },
        speaking: {
          sentences: ['Can I see the menu, please?', 'I would like the soup, please.', 'How much does it cost?', 'Not too much, thank you.', 'Could we have the bill, please?'],
          question: { q: 'What do you usually order in a restaurant?', sample: 'I usually order rice and chicken.' }
        }
      },

      /* ================= Unit 7 ================= */
      {
        id: 'a2u7', title: 'Work & Experience', grammar: 'present perfect (ever / never)',
        brief: {
          vocab: {
            goal: W('Learn 12 words about work and experience.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับการทำงานและประสบการณ์'),
            points: [
              W('People at work: boss, manager, colleague.', 'คนในที่ทำงาน: boss (หัวหน้า), manager (ผู้จัดการ), colleague (เพื่อนร่วมงาน)'),
              W('Getting a job: apply, interview, salary, skill, experience.', 'การหางาน: apply (สมัคร), interview (สัมภาษณ์), salary (เงินเดือน), skill (ทักษะ), experience (ประสบการณ์)')
            ]
          },
          listening: {
            goal: W('Understand a job interview.', 'เข้าใจการสัมภาษณ์งาน'),
            points: [
              W('Listen for “Have you ever …?” and the short answers “Yes, I have.” / “No, I haven’t.”', 'ฟัง “Have you ever …?” และคำตอบสั้นๆ “Yes, I have.” / “No, I haven’t.”'),
              W('Notice the difference: “I have worked” (experience) and “I worked last year” (a finished time).', 'สังเกตความต่าง: “I have worked” (ประสบการณ์) กับ “I worked last year” (เวลาที่จบไปแล้ว)')
            ]
          },
          reading: {
            goal: W('Read a text about a woman’s career (about 140 words).', 'อ่านบทความเกี่ยวกับเส้นทางอาชีพของผู้หญิงคนหนึ่ง (ประมาณ 140 คำ)'),
            points: [
              W('Text structure: (1) who she is, (2) past jobs, (3) experience abroad, (4) her present job and a closing quote.', 'โครงสร้าง: (1) เธอเป็นใคร (2) งานในอดีต (3) ประสบการณ์ต่างประเทศ (4) งานปัจจุบันและคำพูดปิด'),
              W('Find “has / have + past participle” (has worked, has been).', 'หา “has / have + past participle” (has worked, has been)')
            ]
          },
          writing: {
            goal: W('Write about life experience with the present perfect.', 'เขียนเรื่องประสบการณ์ชีวิตด้วย present perfect'),
            points: [
              W('have / has + past participle: I have worked. She has been to Spain.', 'have / has + past participle: I have worked. (ฉันเคยทำงาน) She has been to Spain. (เธอเคยไปสเปน)'),
              W('ever (in questions) and never (= not at any time): Have you ever eaten sushi? I have never been to Japan.', 'ever (ในคำถาม) และ never (= ไม่เคยเลย): Have you ever eaten sushi? (คุณเคยกินซูชิไหม) I have never been to Japan. (ฉันไม่เคยไปญี่ปุ่น)'),
              W('Irregular participles: be → been, see → seen, have → had, meet → met.', 'participle ไม่ปกติ: be → been, see → seen, have → had, meet → met'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about things you have and have not done.', 'พูดเรื่องสิ่งที่คุณเคยและไม่เคยทำ'),
            points: [
              W('Say “have” softly: I’ve, you’ve, she’s.', 'พูด “have” เบาๆ: I’ve, you’ve, she’s'),
              W('Stress “ever” and “never”: Have you EVER been abroad?', 'เน้นเสียง “ever” และ “never”: Have you EVER been abroad?')
            ]
          }
        },
        vocab: [
          { w: 'experience', th: 'ประสบการณ์', en: 'knowledge you get from doing something', e: '🧠', ex: 'She has a lot of experience in teaching.', exTh: 'เธอมีประสบการณ์การสอนมาก' },
          { w: 'colleague', th: 'เพื่อนร่วมงาน', en: 'a person you work with', e: '🧑‍🤝‍🧑', ex: 'My colleague helped me with the report.', exTh: 'เพื่อนร่วมงานช่วยฉันทำรายงาน' },
          { w: 'boss', th: 'เจ้านาย หัวหน้า', en: 'the person who is in charge at work', e: '👔', ex: 'My boss is very kind.', exTh: 'เจ้านายของฉันใจดีมาก' },
          { w: 'interview', th: 'การสัมภาษณ์', en: 'a meeting to ask questions about a job', e: '🗣️', ex: 'I have a job interview on Monday.', exTh: 'ฉันมีสัมภาษณ์งานวันจันทร์' },
          { w: 'apply', th: 'สมัคร ยื่นใบสมัคร', en: 'to ask officially for a job or a place', e: '📨', ex: 'I want to apply for this job.', exTh: 'ฉันอยากสมัครงานนี้' },
          { w: 'salary', th: 'เงินเดือน', en: 'money you get every month for your work', e: '💵', ex: 'The salary is paid every month.', exTh: 'เงินเดือนจ่ายทุกเดือน' },
          { w: 'skill', th: 'ทักษะ ความชำนาญ', en: 'the ability to do something well', e: '🛠️', ex: 'Speaking English is a useful skill.', exTh: 'การพูดภาษาอังกฤษเป็นทักษะที่มีประโยชน์' },
          { w: 'manager', th: 'ผู้จัดการ', en: 'a person who is in charge of other workers', e: '🧑‍💼', ex: 'The manager spoke to every worker.', exTh: 'ผู้จัดการพูดคุยกับพนักงานทุกคน' },
          { w: 'part-time', th: 'พาร์ทไทม์ (ไม่เต็มเวลา)', en: 'for only a part of the working day or week', e: '🕐', ex: 'He has a part-time job at a café.', exTh: 'เขาทำงานพาร์ทไทม์ที่ร้านกาแฟ' },
          { w: 'training', th: 'การฝึกอบรม', en: 'learning how to do a job', e: '🎓', ex: 'The new workers had a week of training.', exTh: 'พนักงานใหม่ได้รับการฝึกอบรมหนึ่งสัปดาห์' },
          { w: 'abroad', th: 'ต่างประเทศ', en: 'in or to another country', e: '🌍', ex: 'She has worked abroad for two years.', exTh: 'เธอทำงานต่างประเทศมาสองปีแล้ว' },
          { w: 'team', th: 'ทีม กลุ่ม', en: 'a group of people who work or play together', e: '👥', ex: 'Our team works well together.', exTh: 'ทีมของเราทำงานร่วมกันได้ดี' }
        ],
        listening: {
          title: 'A Job Interview',
          text: 'Manager: Thank you for coming, Jenny. Have you ever worked in a café?\nJenny: Yes, I have. I have worked in a café for two years.\nManager: Have you ever managed a team?\nJenny: No, I haven’t, but I have trained new workers.\nManager: Have you ever worked abroad?\nJenny: Yes, I have. I worked in Spain last year.\nManager: Have you ever had problems with customers?\nJenny: Never. I always try to stay calm.\nManager: Good. Can you start on Monday?',
          textTh: 'ผู้จัดการ: ขอบคุณที่มานะ เจนนี่ คุณเคยทำงานในร้านกาแฟไหม\nเจนนี่: เคยค่ะ ฉันทำงานในร้านกาแฟมาสองปีแล้ว\nผู้จัดการ: คุณเคยบริหารทีมไหม\nเจนนี่: ไม่เคยค่ะ แต่ฉันเคยฝึกพนักงานใหม่\nผู้จัดการ: คุณเคยทำงานต่างประเทศไหม\nเจนนี่: เคยค่ะ ฉันทำงานที่สเปนเมื่อปีที่แล้ว\nผู้จัดการ: คุณเคยมีปัญหากับลูกค้าไหม\nเจนนี่: ไม่เคยเลยค่ะ ฉันพยายามใจเย็นเสมอ\nผู้จัดการ: ดี คุณเริ่มงานวันจันทร์ได้ไหม',
          gist: 'Jenny has an interview for a job in a café. She has worked in a café for two years and abroad, but she has never managed a team.',
          questions: [
            { t: 'tf', q: 'Jenny has worked in a café.', a: true, why: W('“Yes, I have. I have worked in a café for two years.”', '“Yes, I have. I have worked in a café for two years.” (เคยค่ะ ทำมาสองปี)') },
            { t: 'mc', q: 'How long has she worked in a café?', o: ['Six months', 'One year', 'Two years', 'Five years'], a: 2, why: W('“…for two years.”', '“…for two years.” (สองปี)') },
            { t: 'tf', q: 'Jenny has managed a team.', a: false, why: W('“No, I haven’t.”', '“No, I haven’t.” (ไม่เคยค่ะ)') },
            { t: 'mc', q: 'What has Jenny done instead?', o: ['Trained new workers', 'Opened a café', 'Taught English', 'Worked as a manager'], a: 0, why: W('“…I have trained new workers.”', '“…I have trained new workers.” (ฉันเคยฝึกพนักงานใหม่)') },
            { t: 'tf', q: 'Jenny has worked abroad.', a: true, why: W('“Yes, I have. I worked in Spain last year.”', '“Yes, I have. I worked in Spain last year.” (เคยค่ะ ทำงานที่สเปนเมื่อปีที่แล้ว)') },
            { t: 'mc', q: 'Where did she work abroad?', o: ['In Italy', 'In Spain', 'In France', 'In Canada'], a: 1, why: W('“I worked in Spain last year.”', '“I worked in Spain last year.” (ทำงานที่สเปน)') },
            { t: 'mc', q: 'When did she work abroad?', o: ['Last year', 'Two years ago', 'Last month', 'Last week'], a: 0, why: W('“…last year.”', '“…last year.” (เมื่อปีที่แล้ว)') },
            { t: 'mc', q: 'What does Jenny say about problems with customers?', o: ['She has never had any.', 'She has often had them.', 'She had one last year.', 'She does not like customers.'], a: 0, why: W('“Never.” She has never had problems.', '“Never.” แปลว่า เธอไม่เคยมีปัญหาเลย') },
            { t: 'mc', q: 'What does the manager ask at the end?', o: ['Can you start on Monday?', 'What is your salary?', 'Where do you live?', 'Do you like coffee?'], a: 0, why: W('“Can you start on Monday?”', '“Can you start on Monday?” (คุณเริ่มงานวันจันทร์ได้ไหม)') },
            { t: 'tf', q: 'Jenny has never worked in a café.', a: false, why: W('She has worked in a café for two years.', 'เธอทำงานในร้านกาแฟมาสองปีแล้ว') }
          ],
          dictation: ['Have you ever worked abroad?', 'I have never been to Japan.', 'She has worked here for two years.', 'He has a part-time job.']
        },
        reading: {
          title: 'Maria’s Career',
          text: 'Maria is thirty years old, and she has had many different jobs. She has worked in a hotel, in a shop and in an office. Her first job was in a small café, and she has never forgotten how hard she worked there. She has also lived abroad: she has been to Canada, Spain and Italy. She has never been to Asia, but she would like to go one day. Last year she applied for a job as a manager in a big company. She had an interview, and the boss said that her experience was excellent. Now she has been in her new job for six months. She has learned many new skills, and she has made a lot of friends. “Have you ever had a job you did not like?” people ask her. “Never,” Maria says. “Every job has taught me something.”',
          textTh: 'มาเรียอายุสามสิบปี และเธอเคยทำงานหลายอย่างมาก เธอเคยทำงานในโรงแรม ในร้านค้า และในออฟฟิศ งานแรกของเธออยู่ในร้านกาแฟเล็กๆ และเธอไม่เคยลืมเลยว่าเธอทำงานหนักแค่ไหนที่นั่น เธอยังเคยอาศัยอยู่ต่างประเทศ เธอเคยไปแคนาดา สเปน และอิตาลี เธอไม่เคยไปเอเชีย แต่อยากไปสักวัน เมื่อปีที่แล้วเธอสมัครงานตำแหน่งผู้จัดการในบริษัทใหญ่ เธอไปสัมภาษณ์ และเจ้านายบอกว่าประสบการณ์ของเธอยอดเยี่ยม ตอนนี้เธออยู่ในงานใหม่มาหกเดือนแล้ว เธอได้เรียนรู้ทักษะใหม่ๆ มากมายและมีเพื่อนเยอะ “คุณเคยมีงานที่ไม่ชอบไหม” ผู้คนถามเธอ “ไม่เคยเลย” มาเรียพูด “ทุกงานสอนอะไรบางอย่างให้ฉัน”',
          gist: 'Maria has had many jobs and has lived abroad. She now works as a manager and says she has never had a job she did not like.',
          tip: W('Present perfect = have / has + past participle. Use it for experience in your life: She has worked in a hotel. never = not at any time: She has never been to Asia. Questions: Have you ever …? For a finished time (last year) use the past simple: She applied last year.', 'present perfect = have / has + past participle ใช้บอกประสบการณ์ในชีวิต: She has worked in a hotel. (เธอเคยทำงานโรงแรม) never = ไม่เคยเลย: She has never been to Asia. (เธอไม่เคยไปเอเชีย) คำถาม: Have you ever …? (คุณเคย … ไหม) ถ้ามีเวลาที่จบแล้ว (last year) ใช้ past simple: She applied last year.'),
          questions: [
            { t: 'mc', q: 'How old is Maria?', o: ['Twenty', 'Twenty-five', 'Thirty', 'Forty'], a: 2, why: W('“Maria is thirty years old.”', '“Maria is thirty years old.” (มาเรียอายุสามสิบ)') },
            { t: 'mc', q: 'Where was Maria’s first job?', o: ['In a hotel', 'In a small café', 'In an office', 'In a shop'], a: 1, why: W('“Her first job was in a small café.”', '“Her first job was in a small café.” (งานแรกอยู่ในร้านกาแฟเล็กๆ)') },
            { t: 'tf', q: 'Maria has worked in a hotel.', a: true, why: W('“She has worked in a hotel, in a shop and in an office.”', '“She has worked in a hotel, in a shop and in an office.” (เธอเคยทำงานในโรงแรม ร้านค้า และออฟฟิศ)') },
            { t: 'mc', q: 'Which country has Maria not visited?', o: ['Canada', 'Spain', 'Italy', 'Japan'], a: 3, why: W('She has been to Canada, Spain and Italy. She has never been to Asia, so not Japan.', 'เธอเคยไปแคนาดา สเปน อิตาลี แต่ไม่เคยไปเอเชีย จึงไม่เคยไปญี่ปุ่น') },
            { t: 'tf', q: 'Maria has been to Asia.', a: false, why: W('“She has never been to Asia.”', '“She has never been to Asia.” (เธอไม่เคยไปเอเชีย)') },
            { t: 'mc', q: 'What job did Maria apply for last year?', o: ['A hotel worker', 'A manager', 'A teacher', 'A cook'], a: 1, why: W('“…applied for a job as a manager.”', '“…applied for a job as a manager.” (สมัครงานตำแหน่งผู้จัดการ)') },
            { t: 'mc', q: 'What did the boss say about her experience?', o: ['It was excellent.', 'It was not enough.', 'It was strange.', 'It was too short.'], a: 0, why: W('“…her experience was excellent.”', '“…her experience was excellent.” (ประสบการณ์ของเธอยอดเยี่ยม)') },
            { t: 'mc', q: 'How long has she been in her new job?', o: ['Two months', 'Six months', 'One year', 'Three years'], a: 1, why: W('“…for six months.”', '“…for six months.” (หกเดือน)') },
            { t: 'tf', q: 'Maria has never had a job she did not like.', a: true, why: W('“Never,” Maria says.', 'มาเรียตอบว่า “Never.” (ไม่เคยเลย)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['She has never forgotten it.', 'She never has forgot it.', 'She has never forget it.', 'She is never forgotten it.'], a: 0, why: W('has / have + past participle: has never forgotten.', 'has / have + past participle: has never forgotten') }
          ]
        },
        writing: {
          fills: [
            { q: 'I have ___ in a shop. (work)', a: ['worked'], why: W('Present perfect: have + worked.', 'present perfect: have + worked') },
            { q: 'She has ___ to Spain. (be)', a: ['been'], why: W('be → been.', 'be → been') },
            { q: 'Have you ___ eaten sushi?', a: ['ever'], why: W('“Ever” is used in questions about experience.', '“ever” ใช้ในคำถามเรื่องประสบการณ์') },
            { q: 'I have ___ been to Japan. (not once)', a: ['never'], why: W('“Never” = not at any time.', '“never” = ไม่เคยเลย') },
            { q: 'He ___ worked here for two years.', a: ['has'], why: W('He + has + past participle.', 'He + has + past participle') },
            { q: 'We have ___ that film. (see)', a: ['seen'], why: W('see → seen.', 'see → seen') },
            { q: 'Have you ever ___ a famous person? (meet)', a: ['met'], why: W('meet → met.', 'meet → met') },
            { q: 'They have never ___ late. (be)', a: ['been'], why: W('be → been.', 'be → been') }
          ],
          orders: [
            { s: 'Have you ever worked abroad?', th: 'คุณเคยทำงานต่างประเทศไหม', why: W('Question: Have + you + ever + past participle?', 'คำถาม: Have + you + ever + past participle?') },
            { s: 'I have never been to Japan.', th: 'ฉันไม่เคยไปญี่ปุ่น', why: W('Subject + have + never + past participle.', 'ประธาน + have + never + past participle') },
            { s: 'She has worked here for two years.', th: 'เธอทำงานที่นี่มาสองปีแล้ว', why: W('She + has + worked + here + for + time.', 'She + has + worked + here + for + ระยะเวลา') },
            { s: 'He has had many jobs.', th: 'เขาเคยมีงานหลายอย่าง', why: W('have → had in the present perfect: has had.', 'have → had ใน present perfect: has had') }
          ],
          translate: [
            { th: 'คุณเคยทำงานต่างประเทศไหม', a: ['Have you ever worked abroad'], why: W('เคย … ไหม = Have you ever …?', 'เคย … ไหม = Have you ever …?') },
            { th: 'ฉันไม่เคยไปญี่ปุ่น', a: ['I have never been to Japan', "I've never been to Japan"], why: W('ไม่เคยไป = have never been to.', 'ไม่เคยไป = have never been to') },
            { th: 'เธอทำงานที่นี่มาสองปีแล้ว', a: ['She has worked here for two years'], why: W('มาสองปีแล้ว = for two years with has worked.', 'มาสองปีแล้ว = for two years กับ has worked') },
            { th: 'เขาเคยมีงานหลายอย่าง', a: ['He has had many jobs', 'He has had a lot of jobs'], why: W('have → had: has had.', 'have → had: has had') }
          ],
          free: {
            prompt: W('Write 3 sentences about things you have done or have never done.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่คุณเคยทำหรือไม่เคยทำ'),
            sample: 'I have worked in a shop. I have never been to Japan. My friend has visited five countries.',
            checklist: [
              W('I used have / has + past participle.', 'ฉันใช้ have / has + past participle'),
              W('I used never or ever at least once.', 'ฉันใช้ never หรือ ever อย่างน้อยหนึ่งครั้ง'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['Have you ever worked abroad?', 'I have never been to Japan.', 'She has worked here for two years.', 'I have a job interview on Monday.', 'He has a lot of experience.'],
          question: { q: 'Have you ever visited another country?', sample: 'Yes, I have. I have been to Japan.' }
        }
      },

      /* ================= Unit 8 ================= */
      {
        id: 'a2u8', title: 'Shopping & Services', grammar: 'superlatives',
        brief: {
          vocab: {
            goal: W('Learn 12 words for shopping and services.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับการซื้อของและบริการ'),
            points: [
              W('Saving money: bargain, discount, change.', 'การประหยัดเงิน: bargain (ของถูกคุ้ม), discount (ส่วนลด), change (เงินทอน)'),
              W('Papers and places: receipt, queue, delivery, service.', 'ใบเสร็จและสถานที่: receipt (ใบเสร็จ), queue (แถว), delivery (การจัดส่ง), service (บริการ)')
            ]
          },
          listening: {
            goal: W('Understand a customer choosing a phone.', 'เข้าใจลูกค้าที่กำลังเลือกซื้อโทรศัพท์'),
            points: [
              W('Listen for the superlatives: the newest, the most expensive, the cheapest.', 'ฟังรูปขั้นสูงสุด: the newest, the most expensive, the cheapest'),
              W('Write the prices as you hear them.', 'จดราคาตามที่ได้ยิน')
            ]
          },
          reading: {
            goal: W('Read a text about a good day of shopping (about 135 words).', 'อ่านบทความเกี่ยวกับวันช้อปปิ้งที่ดี (ประมาณ 135 คำ)'),
            points: [
              W('Text structure: (1) where and when, (2) the problem, (3) the solution, (4) a happy ending.', 'โครงสร้าง: (1) ที่ไหน เมื่อไหร่ (2) ปัญหา (3) ทางออก (4) จบอย่างมีความสุข'),
              W('Find all the “the + -est / the most” words.', 'หาคำที่เป็น “the + -est / the most” ทั้งหมด')
            ]
          },
          writing: {
            goal: W('Write about the best, the biggest and the cheapest with superlatives.', 'เขียนเรื่องที่ดีที่สุด ใหญ่ที่สุด ถูกที่สุดด้วยรูปขั้นสูงสุด'),
            points: [
              W('Short adjectives: the + adjective-est: the cheapest, the biggest, the tallest.', 'คำสั้น: the + adjective-est: the cheapest, the biggest, the tallest'),
              W('Long adjectives: the most + adjective: the most expensive, the most comfortable.', 'คำยาว: the most + adjective: the most expensive, the most comfortable'),
              W('Irregular: good → the best, bad → the worst. Use “in” for places: the tallest in the class.', 'ไม่ปกติ: good → the best, bad → the worst ใช้ “in” กับกลุ่ม/สถานที่: the tallest in the class'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Ask about prices and talk about the best things.', 'ถามราคาและพูดเรื่องสิ่งที่ดีที่สุด'),
            points: [
              W('Stress the superlative: It is the MOST expensive.', 'เน้นเสียงรูปขั้นสูงสุด: It is the MOST expensive.'),
              W('Be polite: Is there a discount today?', 'พูดสุภาพ: Is there a discount today?')
            ]
          }
        },
        vocab: [
          { w: 'bargain', th: 'ของถูกคุ้มค่า', en: 'something that costs less than usual', e: '🏷️', ex: 'This jacket was a bargain.', exTh: 'เสื้อแจ็คเก็ตตัวนี้ราคาถูกคุ้มมาก' },
          { w: 'discount', th: 'ส่วนลด', en: 'a lower price than usual', e: '💸', ex: 'There is a discount on all shoes today.', exTh: 'วันนี้รองเท้าทุกคู่ลดราคา' },
          { w: 'receipt', th: 'ใบเสร็จรับเงิน', en: 'a paper that shows you paid', e: '🧾', ex: 'Keep the receipt in case you need to return it.', exTh: 'เก็บใบเสร็จไว้เผื่อต้องคืนของ' },
          { w: 'change', th: 'เงินทอน', en: 'money that a shop gives back when you pay too much', e: '🪙', ex: 'The shop gave me my change.', exTh: 'ร้านทอนเงินให้ฉัน' },
          { w: 'customer', th: 'ลูกค้า', en: 'a person who buys things in a shop', e: '🛒', ex: 'The customer asked for a different size.', exTh: 'ลูกค้าขอไซส์อื่น' },
          { w: 'service', th: 'การบริการ', en: 'help that a business gives to people', e: '🛎️', ex: 'The service in this café is excellent.', exTh: 'การบริการในร้านกาแฟนี้ยอดเยี่ยม' },
          { w: 'queue', th: 'แถว คิว', en: 'a line of people who are waiting', e: '🚶', ex: 'There was a long queue at the bank.', exTh: 'มีแถวยาวที่ธนาคาร' },
          { w: 'delivery', th: 'การจัดส่ง', en: 'bringing something to a person’s home', e: '📦', ex: 'The delivery will arrive on Friday.', exTh: 'ของจะมาส่งวันศุกร์' },
          { w: 'size', th: 'ขนาด ไซส์', en: 'how big or small something is', e: '📏', ex: 'What size do you wear?', exTh: 'คุณใส่ไซส์อะไร' },
          { w: 'quality', th: 'คุณภาพ', en: 'how good or bad something is', e: '⭐', ex: 'The quality of this bag is very good.', exTh: 'คุณภาพของกระเป๋าใบนี้ดีมาก' },
          { w: 'fit', th: 'พอดี ใส่ได้พอดี', en: 'to be the right size for you', e: '👖', ex: 'These trousers do not fit me.', exTh: 'กางเกงตัวนี้ใส่ฉันไม่พอดี' },
          { w: 'repair', th: 'ซ่อม', en: 'to make something work again', e: '🔧', ex: 'Can you repair my phone?', exTh: 'คุณซ่อมโทรศัพท์ของฉันได้ไหม' }
        ],
        listening: {
          title: 'At the Phone Shop',
          text: 'Seller: Good morning. Can I help you?\nTom: Yes, I’m looking for a new phone. Which one is the best?\nSeller: This one is the newest, but it’s also the most expensive. It costs 600 dollars.\nTom: That’s too expensive for me. What’s the cheapest one?\nSeller: This one is the cheapest. It costs 150 dollars. But the most popular one is this model. It costs 300 dollars.\nTom: Is there a discount?\nSeller: Yes, today there’s a ten percent discount on it.\nTom: Great. I’ll take the most popular one. Can I have a receipt, please?',
          textTh: 'คนขาย: สวัสดีตอนเช้าครับ ให้ช่วยอะไรไหมครับ\nทอม: ครับ ผมกำลังมองหาโทรศัพท์เครื่องใหม่ เครื่องไหนดีที่สุดครับ\nคนขาย: เครื่องนี้ใหม่ที่สุด แต่ก็แพงที่สุดด้วย ราคา 600 ดอลลาร์ครับ\nทอม: แพงเกินไปสำหรับผม เครื่องที่ถูกที่สุดคือเครื่องไหนครับ\nคนขาย: เครื่องนี้ถูกที่สุด ราคา 150 ดอลลาร์ แต่รุ่นที่ได้รับความนิยมที่สุดคือรุ่นนี้ ราคา 300 ดอลลาร์ครับ\nทอม: มีส่วนลดไหมครับ\nคนขาย: มีครับ วันนี้ลด 10 เปอร์เซ็นต์สำหรับรุ่นนี้\nทอม: เยี่ยมเลย ผมเอารุ่นที่นิยมที่สุดครับ ขอใบเสร็จด้วยครับ',
          gist: 'Tom wants a new phone. The newest is too expensive, so he buys the most popular one with a discount.',
          questions: [
            { t: 'mc', q: 'What is Tom looking for?', o: ['A new phone', 'A new bag', 'A computer', 'A watch'], a: 0, why: W('“I’m looking for a new phone.”', '“I’m looking for a new phone.” (กำลังมองหาโทรศัพท์เครื่องใหม่)') },
            { t: 'mc', q: 'Which phone is the newest?', o: ['The cheapest one', 'The most expensive one', 'The most popular one', 'The smallest one'], a: 1, why: W('“This one is the newest, but it’s also the most expensive.”', '“This one is the newest, but it’s also the most expensive.” (ใหม่ที่สุดและแพงที่สุด)') },
            { t: 'mc', q: 'How much is the most expensive phone?', o: ['150 dollars', '300 dollars', '600 dollars', '900 dollars'], a: 2, why: W('“It costs 600 dollars.”', '“It costs 600 dollars.” (ราคา 600 ดอลลาร์)') },
            { t: 'tf', q: 'Tom thinks the newest phone is cheap.', a: false, why: W('Tom says “That’s too expensive for me.”', 'ทอมพูดว่า “That’s too expensive for me.” (แพงเกินไปสำหรับผม)') },
            { t: 'mc', q: 'How much is the cheapest phone?', o: ['150 dollars', '300 dollars', '600 dollars', '50 dollars'], a: 0, why: W('“It costs 150 dollars.”', '“It costs 150 dollars.” (ราคา 150 ดอลลาร์)') },
            { t: 'mc', q: 'How much is the most popular model?', o: ['150 dollars', '300 dollars', '600 dollars', '350 dollars'], a: 1, why: W('“…the most popular one is this model. It costs 300 dollars.”', '“…the most popular one is this model. It costs 300 dollars.” (รุ่นที่นิยมที่สุดราคา 300 ดอลลาร์)') },
            { t: 'mc', q: 'How big is the discount?', o: ['Five percent', 'Ten percent', 'Twenty percent', 'Fifty percent'], a: 1, why: W('“…a ten percent discount.”', '“…a ten percent discount.” (ส่วนลด 10 เปอร์เซ็นต์)') },
            { t: 'mc', q: 'Which phone does Tom take?', o: ['The cheapest one', 'The most expensive one', 'The most popular one', 'None'], a: 2, why: W('“I’ll take the most popular one.”', '“I’ll take the most popular one.” (ผมเอารุ่นที่นิยมที่สุด)') },
            { t: 'mc', q: 'What does Tom ask for at the end?', o: ['A receipt', 'A bag', 'Some change', 'A delivery'], a: 0, why: W('“Can I have a receipt, please?”', '“Can I have a receipt, please?” (ขอใบเสร็จด้วย)') },
            { t: 'tf', q: 'Tom buys the cheapest phone.', a: false, why: W('He buys the most popular one, not the cheapest.', 'เขาซื้อรุ่นที่นิยมที่สุด ไม่ใช่รุ่นที่ถูกที่สุด') }
          ],
          dictation: ['This is the cheapest phone in the shop.', 'It is the most expensive one.', 'Can I have a receipt, please?', 'There is a discount today.']
        },
        reading: {
          title: 'The Best Shopping Day',
          text: 'Last Saturday Nina went shopping in the town centre. It was the busiest day of the month, and there was a long queue outside the biggest shop. Inside, the prices were the lowest of the year because of a big discount. Nina wanted a new jacket. She tried on three, but the first one did not fit her and the second one was too expensive. The third jacket was the nicest, and it was also the cheapest. It was a real bargain! The shop assistant was the friendliest person she met all day. He put the jacket in a bag and gave her a receipt. On the way home Nina stopped at a small café. “This is the best day of my shopping life,” she told her sister on the phone.',
          textTh: 'วันเสาร์ที่แล้วนีน่าไปช้อปปิ้งที่ใจกลางเมือง เป็นวันที่คึกคักที่สุดของเดือน และมีแถวยาวหน้าร้านที่ใหญ่ที่สุด ข้างในราคาต่ำที่สุดของปีเพราะมีส่วนลดใหญ่ นีน่าอยากได้แจ็คเก็ตตัวใหม่ เธอลองสามตัว แต่ตัวแรกใส่ไม่พอดี และตัวที่สองแพงเกินไป ตัวที่สามสวยที่สุดและถูกที่สุดด้วย เป็นของถูกคุ้มจริงๆ! พนักงานร้านเป็นคนที่เป็นมิตรที่สุดที่เธอพบทั้งวัน เขาใส่แจ็คเก็ตลงถุงและให้ใบเสร็จ ระหว่างทางกลับบ้านนีน่าแวะร้านกาแฟเล็กๆ “นี่คือวันช้อปปิ้งที่ดีที่สุดในชีวิตของฉัน” เธอบอกพี่/น้องสาวทางโทรศัพท์',
          gist: 'Nina finds a nice, cheap jacket on a busy shopping day with a big discount.',
          tip: W('Superlatives: short adjectives → the + -est (the cheapest, the biggest, the nicest). Long adjectives → the most + adjective (the most expensive). Irregular: good → the best, bad → the worst.', 'รูปขั้นสูงสุด: คำสั้น → the + -est (the cheapest, the biggest, the nicest) คำยาว → the most + adjective (the most expensive) ไม่ปกติ: good → the best, bad → the worst'),
          questions: [
            { t: 'mc', q: 'Where did Nina go shopping?', o: ['In the town centre', 'At the airport', 'In a village', 'Online'], a: 0, why: W('“…went shopping in the town centre.”', '“…went shopping in the town centre.” (ไปช้อปปิ้งที่ใจกลางเมือง)') },
            { t: 'mc', q: 'What was Saturday like?', o: ['The busiest day of the month', 'A quiet day', 'A rainy day', 'A holiday'], a: 0, why: W('“It was the busiest day of the month.”', '“It was the busiest day of the month.” (เป็นวันที่คึกคักที่สุดของเดือน)') },
            { t: 'mc', q: 'Why were the prices so low?', o: ['There was a big discount.', 'It was the end of the month.', 'The shop was new.', 'It was a holiday.'], a: 0, why: W('“…because of a big discount.”', '“…because of a big discount.” (เพราะมีส่วนลดใหญ่)') },
            { t: 'mc', q: 'What did Nina want to buy?', o: ['A jacket', 'Shoes', 'A phone', 'A bag'], a: 0, why: W('“Nina wanted a new jacket.”', '“Nina wanted a new jacket.” (นีน่าอยากได้แจ็คเก็ตตัวใหม่)') },
            { t: 'mc', q: 'What was wrong with the first jacket?', o: ['It did not fit her.', 'It was dirty.', 'It was too expensive.', 'It was too long.'], a: 0, why: W('“…the first one did not fit her.”', '“…the first one did not fit her.” (ตัวแรกใส่ไม่พอดี)') },
            { t: 'tf', q: 'The second jacket was too expensive.', a: true, why: W('“…the second one was too expensive.”', '“…the second one was too expensive.” (ตัวที่สองแพงเกินไป)') },
            { t: 'mc', q: 'Which jacket did Nina buy?', o: ['The first', 'The second', 'The third', 'None'], a: 2, why: W('The third was the nicest and the cheapest.', 'ตัวที่สามสวยที่สุดและถูกที่สุด') },
            { t: 'tf', q: 'The third jacket was the most expensive.', a: false, why: W('“…it was also the cheapest.”', '“…it was also the cheapest.” (มันถูกที่สุดด้วย)') },
            { t: 'mc', q: 'What did the shop assistant give her?', o: ['A receipt', 'Some change', 'A discount card', 'A gift'], a: 0, why: W('“…gave her a receipt.”', '“…gave her a receipt.” (ให้ใบเสร็จ)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['It was the cheapest jacket.', 'It was the most cheap jacket.', 'It was cheapest jacket.', 'It was the cheaper jacket.'], a: 0, why: W('Short adjective: the cheapest.', 'คำคุณศัพท์สั้น: the cheapest') }
          ]
        },
        writing: {
          fills: [
            { q: 'It is the ___ phone in the shop. (cheap)', a: ['cheapest'], why: W('cheap → the cheapest.', 'cheap → the cheapest') },
            { q: 'This is the ___ expensive bag in the shop.', a: ['most'], why: W('Long adjective: the most expensive.', 'คำยาว: the most expensive') },
            { q: 'He is the ___ person I know. (funny)', a: ['funniest'], why: W('funny → the funniest (y → i).', 'funny → the funniest (y → i)') },
            { q: 'That was the ___ film of the year. (good)', a: ['best'], why: W('good → the best.', 'good → the best') },
            { q: 'Today is the ___ day of my life. (bad)', a: ['worst'], why: W('bad → the worst.', 'bad → the worst') },
            { q: 'She is the ___ girl in the class. (tall)', a: ['tallest'], why: W('tall → the tallest.', 'tall → the tallest') },
            { q: 'Which is the ___ road to the station? (short)', a: ['shortest'], why: W('short → the shortest.', 'short → the shortest') },
            { q: 'This is the ___ shop in town. (big)', a: ['biggest'], why: W('big → the biggest (double the g).', 'big → the biggest (เติม g อีกตัว)') }
          ],
          orders: [
            { s: 'This is the cheapest phone in the shop.', th: 'นี่คือโทรศัพท์ที่ถูกที่สุดในร้าน', why: W('This + is + the + superlative + noun + in + place.', 'This + is + the + รูปขั้นสูงสุด + คำนาม + in + สถานที่') },
            { s: 'She is the tallest girl in the class.', th: 'เธอเป็นเด็กผู้หญิงที่สูงที่สุดในห้อง', why: W('Use “in” before a group or place: in the class.', 'ใช้ “in” หน้ากลุ่มหรือสถานที่: in the class') },
            { s: 'What is the best restaurant in town?', th: 'ร้านอาหารที่ดีที่สุดในเมืองคือร้านไหน', why: W('Question: What + is + the best + noun + in + place?', 'คำถาม: What + is + the best + คำนาม + in + สถานที่?') },
            { s: 'It is the most expensive one.', th: 'อันนี้แพงที่สุด', why: W('Long adjective: the most expensive.', 'คำยาว: the most expensive') }
          ],
          translate: [
            { th: 'นี่คือโทรศัพท์ที่ถูกที่สุดในร้าน', a: ['This is the cheapest phone in the shop'], why: W('ที่สุด = the + -est: the cheapest.', 'ที่สุด = the + -est: the cheapest') },
            { th: 'เธอสูงที่สุดในห้อง', a: ['She is the tallest in the class', 'She is the tallest girl in the class'], why: W('the tallest in the class.', 'the tallest in the class') },
            { th: 'ร้านอาหารที่ดีที่สุดในเมืองคือร้านไหน', a: ['What is the best restaurant in town'], why: W('ดีที่สุด = the best.', 'ดีที่สุด = the best') },
            { th: 'อันนี้แพงที่สุด', a: ['It is the most expensive one', 'This one is the most expensive', 'This is the most expensive one', 'This is the most expensive'], why: W('แพงที่สุด = the most expensive.', 'แพงที่สุด = the most expensive') }
          ],
          free: {
            prompt: W('Write 3 sentences about the best, the biggest or the cheapest things in your town.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่ดีที่สุด ใหญ่ที่สุด หรือถูกที่สุดในเมืองของคุณ'),
            sample: 'The market is the biggest place in my town. The bus is the cheapest way to travel. The new café is the best place for coffee.',
            checklist: [
              W('I used the + superlative.', 'ฉันใช้ the + รูปขั้นสูงสุด'),
              W('I used -est or most correctly.', 'ฉันใช้ -est หรือ most ถูกต้อง'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['This is the cheapest phone.', 'It is the most expensive one.', 'Can I have a receipt, please?', 'Is there a discount today?', 'What is the best restaurant in town?'],
          question: { q: 'What is the best shop in your town?', sample: 'The best shop is the big market near the station.' }
        }
      },

      /* ================= Unit 9 ================= */
      {
        id: 'a2u9', title: 'Technology', grammar: 'just / already / yet',
        brief: {
          vocab: {
            goal: W('Learn 12 words about phones, computers and the internet.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับโทรศัพท์ คอมพิวเตอร์ และอินเทอร์เน็ต'),
            points: [
              W('Parts of a device: screen, battery. Actions: charge, download, update, connect.', 'ส่วนของอุปกรณ์: screen (หน้าจอ), battery (แบตเตอรี่) การกระทำ: charge (ชาร์จ), download (ดาวน์โหลด), update (อัปเดต), connect (เชื่อมต่อ)'),
              W('Keep your password private.', 'เก็บ password (รหัสผ่าน) เป็นความลับ')
            ]
          },
          listening: {
            goal: W('Understand two friends solving a phone problem.', 'เข้าใจเพื่อนสองคนที่กำลังแก้ปัญหาโทรศัพท์'),
            points: [
              W('Listen for “just”, “already” and “yet”.', 'ฟังคำว่า “just”, “already” และ “yet”'),
              W('Listen for yes / no answers: “Yes, I have.” “No, not yet.”', 'ฟังคำตอบใช่/ไม่ใช่: “Yes, I have.” “No, not yet.”')
            ]
          },
          reading: {
            goal: W('Read a text about a day when the internet stops (about 150 words).', 'อ่านบทความเกี่ยวกับวันที่อินเทอร์เน็ตใช้ไม่ได้ (ประมาณ 150 คำ)'),
            points: [
              W('Text structure: (1) the problem, (2) what the person has done, (3) a phone call, (4) the end of the story.', 'โครงสร้าง: (1) ปัญหา (2) สิ่งที่ทำไปแล้ว (3) การโทรศัพท์ (4) จบเรื่อง'),
              W('Find “has just”, “has already” and “has not … yet”.', 'หา “has just”, “has already” และ “has not … yet”')
            ]
          },
          writing: {
            goal: W('Write about recent actions with just, already and yet.', 'เขียนเรื่องที่เพิ่งทำด้วย just, already และ yet'),
            points: [
              W('just = a very short time ago: I have just downloaded an app.', 'just = เพิ่งทำไปเมื่อครู่: I have just downloaded an app. (ฉันเพิ่งดาวน์โหลดแอป)'),
              W('already = earlier than expected, in positive sentences: She has already charged it.', 'already = ทำไปแล้ว (เร็วกว่าที่คิด) ในประโยคบอกเล่า: She has already charged it. (เธอชาร์จแล้ว)'),
              W('yet = until now, in questions and negatives at the end: Have you updated it yet? I have not sent it yet.', 'yet = จนถึงตอนนี้ ใช้ท้ายคำถามและประโยคปฏิเสธ: Have you updated it yet? (อัปเดตหรือยัง) I have not sent it yet. (ฉันยังไม่ได้ส่ง)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about what you have just done and not done yet.', 'พูดเรื่องสิ่งที่เพิ่งทำและยังไม่ได้ทำ'),
            points: [
              W('Stress “just”, “already” and “yet”.', 'เน้นเสียง “just”, “already” และ “yet”'),
              W('Use short answers: Yes, I have. / No, not yet.', 'ตอบสั้นๆ: Yes, I have. / No, not yet.')
            ]
          }
        },
        vocab: [
          { w: 'device', th: 'อุปกรณ์', en: 'a machine like a phone or a tablet', e: '📱', ex: 'My phone is my favourite device.', exTh: 'โทรศัพท์เป็นอุปกรณ์ที่ฉันชอบที่สุด' },
          { w: 'screen', th: 'หน้าจอ', en: 'the flat part that shows pictures and words', e: '🖥️', ex: 'The screen of my phone is broken.', exTh: 'หน้าจอโทรศัพท์ของฉันแตก' },
          { w: 'battery', th: 'แบตเตอรี่', en: 'it gives power to a phone', e: '🔋', ex: 'My battery is almost empty.', exTh: 'แบตเตอรี่ของฉันเกือบหมด' },
          { w: 'charge', th: 'ชาร์จ', en: 'to put power into a battery', e: '🔌', ex: 'I need to charge my phone.', exTh: 'ฉันต้องชาร์จโทรศัพท์' },
          { w: 'download', th: 'ดาวน์โหลด', en: 'to copy a file or app to your device', e: '⬇️', ex: 'I will download the app now.', exTh: 'ฉันจะดาวน์โหลดแอปตอนนี้' },
          { w: 'password', th: 'รหัสผ่าน', en: 'a secret word you use to open something', e: '🔑', ex: 'Do not tell anyone your password.', exTh: 'อย่าบอกรหัสผ่านให้ใคร' },
          { w: 'website', th: 'เว็บไซต์', en: 'a place on the internet with pages of information', e: '🌐', ex: 'I found the answer on a website.', exTh: 'ฉันเจอคำตอบในเว็บไซต์' },
          { w: 'message', th: 'ข้อความ', en: 'words you send to a person', e: '💬', ex: 'She sent me a message this morning.', exTh: 'เธอส่งข้อความมาหาฉันเมื่อเช้านี้' },
          { w: 'update', th: 'อัปเดต การอัปเดต', en: 'to change something to the newest version', e: '🔄', ex: 'My phone needs an update.', exTh: 'โทรศัพท์ของฉันต้องอัปเดต' },
          { w: 'online', th: 'ออนไลน์ บนอินเทอร์เน็ต', en: 'connected to the internet', e: '📶', ex: 'I bought these shoes online.', exTh: 'ฉันซื้อรองเท้าคู่นี้ออนไลน์' },
          { w: 'app', th: 'แอป โปรแกรมบนมือถือ', en: 'a program you use on a phone', e: '📲', ex: 'This app helps me learn English.', exTh: 'แอปนี้ช่วยให้ฉันเรียนภาษาอังกฤษ' },
          { w: 'connect', th: 'เชื่อมต่อ', en: 'to join to a network or another device', e: '🔗', ex: 'I cannot connect to the internet.', exTh: 'ฉันเชื่อมต่ออินเทอร์เน็ตไม่ได้' }
        ],
        listening: {
          title: 'My Phone Problem',
          text: 'Mia: Tom, can you help me? I’ve just downloaded a new app, but it doesn’t work.\nTom: Have you updated your phone yet?\nMia: No, not yet.\nTom: There’s an update. And have you charged the battery? It’s almost empty.\nMia: Yes, I’ve already charged it.\nTom: OK. Have you connected to the internet yet?\nMia: Yes, I’ve already done that. I’ve just checked the wifi, and it’s fine.\nTom: Then update the phone first.',
          textTh: 'มีย์: ทอม ช่วยฉันหน่อยได้ไหม ฉันเพิ่งดาวน์โหลดแอปใหม่ แต่มันใช้ไม่ได้\nทอม: เธออัปเดตโทรศัพท์หรือยัง\nมีย์: ยังเลย\nทอม: มีอัปเดตอยู่ แล้วเธอชาร์จแบตเตอรี่หรือยัง มันเกือบหมดแล้ว\nมีย์: ชาร์จแล้ว\nทอม: โอเค แล้วเชื่อมต่ออินเทอร์เน็ตหรือยัง\nมีย์: เชื่อมแล้ว ฉันเพิ่งเช็ก wifi และมันปกติดี\nทอม: งั้นอัปเดตโทรศัพท์ก่อนเลย',
          gist: 'Mia has just downloaded an app but it does not work. She has not updated her phone yet. Tom tells her to update it first.',
          questions: [
            { t: 'mc', q: 'What has Mia just done?', o: ['Downloaded a new app', 'Bought a phone', 'Broken her screen', 'Sent a message'], a: 0, why: W('“I’ve just downloaded a new app.”', '“I’ve just downloaded a new app.” (ฉันเพิ่งดาวน์โหลดแอปใหม่)') },
            { t: 'mc', q: 'What is the problem?', o: ['The app does not work.', 'The phone is lost.', 'The screen is broken.', 'She forgot her password.'], a: 0, why: W('“…but it doesn’t work.”', '“…but it doesn’t work.” (แต่ใช้ไม่ได้)') },
            { t: 'tf', q: 'Mia has already updated her phone.', a: false, why: W('“No, not yet.”', '“No, not yet.” (ยังเลย)') },
            { t: 'mc', q: 'What does Tom say about the battery?', o: ['It is almost empty.', 'It is full.', 'It is broken.', 'It is new.'], a: 0, why: W('“It’s almost empty.”', '“It’s almost empty.” (มันเกือบหมด)') },
            { t: 'tf', q: 'Mia has already charged the battery.', a: true, why: W('“Yes, I’ve already charged it.”', '“Yes, I’ve already charged it.” (ชาร์จแล้ว)') },
            { t: 'tf', q: 'Mia has connected to the internet.', a: true, why: W('“Yes, I’ve already done that.”', '“Yes, I’ve already done that.” (เชื่อมแล้ว)') },
            { t: 'mc', q: 'What has Mia just checked?', o: ['The wifi', 'The battery', 'The screen', 'The password'], a: 0, why: W('“I’ve just checked the wifi, and it’s fine.”', '“I’ve just checked the wifi, and it’s fine.” (เพิ่งเช็ก wifi ปกติดี)') },
            { t: 'mc', q: 'What does Tom tell Mia to do first?', o: ['Update the phone', 'Buy a new phone', 'Call the shop', 'Restart the router'], a: 0, why: W('“Then update the phone first.”', '“Then update the phone first.” (งั้นอัปเดตโทรศัพท์ก่อน)') },
            { t: 'tf', q: 'Tom downloaded the new app.', a: false, why: W('Mia downloaded the app, not Tom.', 'มีย์เป็นคนดาวน์โหลดแอป ไม่ใช่ทอม') },
            { t: 'mc', q: 'What does Tom ask first?', o: ['Have you updated your phone yet?', 'Have you charged the battery?', 'Have you called a shop?', 'Have you downloaded it?'], a: 0, why: W('His first question is “Have you updated your phone yet?”', 'คำถามแรกของทอมคือ “Have you updated your phone yet?”') }
          ],
          dictation: ['I have just downloaded a new app.', 'Have you updated your phone yet?', 'I have already charged the battery.', 'She has not sent the message yet.']
        },
        reading: {
          title: 'A Day Without Wifi',
          text: 'Leo’s internet has stopped working. Leo is angry. He has just downloaded a new game, but he has not played it yet. He has already restarted the router twice, and it still does not work. His mother asks, “Have you called the company yet?” “Not yet,” says Leo. Then he calls, and a woman says that there is a problem in the whole street. Engineers have already started to fix it, but it will take two hours. Leo has nothing to do. He has already finished his homework, and he has already read his book. So he puts his phone down and goes to the park with his friends. When he comes home, the wifi works again. His sister asks, “Have you played your new game yet?” Leo laughs. “Not yet. I’ve just played football for two hours, and I’m tired!”',
          textTh: 'อินเทอร์เน็ตของลีโอใช้ไม่ได้ ลีโอโมโห เขาเพิ่งดาวน์โหลดเกมใหม่ แต่ยังไม่ได้เล่น เขารีสตาร์ตเราเตอร์สองครั้งแล้วแต่ก็ยังใช้ไม่ได้ แม่ถามว่า “โทรหาบริษัทหรือยัง” “ยังครับ” ลีโอตอบ แล้วเขาก็โทร ผู้หญิงที่รับสายบอกว่ามีปัญหาทั้งถนน ช่างเริ่มซ่อมแล้ว แต่จะใช้เวลาสองชั่วโมง ลีโอไม่มีอะไรทำ เขาทำการบ้านเสร็จแล้ว และอ่านหนังสือจบแล้ว เขาจึงวางโทรศัพท์แล้วไปสวนสาธารณะกับเพื่อน เมื่อกลับถึงบ้าน wifi ใช้ได้อีกครั้ง พี่/น้องสาวถามว่า “เล่นเกมใหม่หรือยัง” ลีโอหัวเราะ “ยังเลย ฉันเพิ่งเล่นฟุตบอลมาสองชั่วโมง เหนื่อยแล้ว!”',
          gist: 'Leo’s internet stops working. He waits and goes to the park. When he comes home the wifi works, but he is too tired to play his new game.',
          tip: W('just = a moment ago: He has just downloaded a game. already = before now: He has already finished. yet = until now, in questions and negatives: Have you called yet? He has not played it yet.', 'just = เพิ่งทำเมื่อครู่: He has just downloaded a game. (เขาเพิ่งดาวน์โหลดเกม) already = ทำไปแล้ว: He has already finished. (เขาทำเสร็จแล้ว) yet = จนถึงตอนนี้ ใช้ในคำถามและปฏิเสธ: Have you called yet? (โทรหรือยัง) He has not played it yet. (เขายังไม่ได้เล่น)'),
          questions: [
            { t: 'mc', q: 'What is the problem?', o: ['The internet does not work.', 'The phone is lost.', 'The game is too hard.', 'The battery is empty.'], a: 0, why: W('“Leo’s internet has stopped working.”', '“Leo’s internet has stopped working.” (อินเทอร์เน็ตของลีโอใช้ไม่ได้)') },
            { t: 'tf', q: 'Leo has played his new game.', a: false, why: W('“…he has not played it yet.”', '“…he has not played it yet.” (เขายังไม่ได้เล่น)') },
            { t: 'mc', q: 'What has Leo already done to the router?', o: ['Restarted it twice', 'Bought a new one', 'Turned it off for a day', 'Nothing'], a: 0, why: W('“He has already restarted the router twice.”', '“He has already restarted the router twice.” (เขารีสตาร์ตเราเตอร์สองครั้งแล้ว)') },
            { t: 'mc', q: 'What does his mother ask?', o: ['Have you called the company yet?', 'Have you done your homework?', 'Have you eaten yet?', 'Have you finished the game?'], a: 0, why: W('“Have you called the company yet?”', '“Have you called the company yet?” (โทรหาบริษัทหรือยัง)') },
            { t: 'mc', q: 'What does the woman on the phone say?', o: ['There is a problem in the whole street.', 'Leo must pay first.', 'The router is broken.', 'Nobody can help today.'], a: 0, why: W('“…there is a problem in the whole street.”', '“…there is a problem in the whole street.” (มีปัญหาทั้งถนน)') },
            { t: 'mc', q: 'How long will the repair take?', o: ['One hour', 'Two hours', 'Three hours', 'A whole day'], a: 1, why: W('“…it will take two hours.”', '“…it will take two hours.” (จะใช้เวลาสองชั่วโมง)') },
            { t: 'tf', q: 'Leo has already finished his homework.', a: true, why: W('“He has already finished his homework.”', '“He has already finished his homework.” (เขาทำการบ้านเสร็จแล้ว)') },
            { t: 'mc', q: 'Where does Leo go?', o: ['To the park with his friends', 'To school', 'To the company', 'To a café'], a: 0, why: W('“…goes to the park with his friends.”', '“…goes to the park with his friends.” (ไปสวนสาธารณะกับเพื่อน)') },
            { t: 'tf', q: 'The wifi works again when Leo comes home.', a: true, why: W('“When he comes home, the wifi works again.”', '“When he comes home, the wifi works again.” (เมื่อกลับถึงบ้าน wifi ใช้ได้อีก)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['He has not played it yet.', 'He has not played it already.', 'He has yet not played it.', 'He not has played it yet.'], a: 0, why: W('“Yet” goes at the end of negatives: has not played it yet.', '“yet” อยู่ท้ายประโยคปฏิเสธ: has not played it yet') }
          ]
        },
        writing: {
          fills: [
            { q: 'I have ___ finished my homework. (a moment ago)', a: ['just'], why: W('“Just” = a very short time ago.', '“just” = เพิ่งทำเมื่อครู่') },
            { q: 'She has ___ left. (before now)', a: ['already'], why: W('“Already” shows it is done before now.', '“already” แสดงว่าทำเสร็จแล้ว') },
            { q: 'Have you called him ___?', a: ['yet'], why: W('“Yet” is used at the end of questions.', '“yet” ใช้ท้ายคำถาม') },
            { q: 'I have not eaten ___.', a: ['yet'], why: W('“Yet” is used at the end of negatives.', '“yet” ใช้ท้ายประโยคปฏิเสธ') },
            { q: 'I have already ___ it. (see)', a: ['seen'], why: W('see → seen.', 'see → seen') },
            { q: 'He has just ___ a new app. (download)', a: ['downloaded'], why: W('download + -ed.', 'download + -ed') },
            { q: 'They have not ___ yet. (arrive)', a: ['arrived'], why: W('arrive + -d: arrived.', 'arrive + -d: arrived') },
            { q: 'Has she sent the message ___?', a: ['yet'], why: W('“Yet” at the end of a question.', '“yet” ท้ายคำถาม') }
          ],
          orders: [
            { s: 'I have just downloaded a new app.', th: 'ฉันเพิ่งดาวน์โหลดแอปใหม่', why: W('Subject + have + just + past participle + …', 'ประธาน + have + just + past participle + …') },
            { s: 'Have you updated your phone yet?', th: 'คุณอัปเดตโทรศัพท์แล้วหรือยัง', why: W('Question: Have + you + past participle + … + yet?', 'คำถาม: Have + you + past participle + … + yet?') },
            { s: 'She has already charged the battery.', th: 'เธอชาร์จแบตเตอรี่แล้ว', why: W('“Already” goes between has and the participle.', '“already” อยู่ระหว่าง has กับ past participle') },
            { s: 'I have not sent the message yet.', th: 'ฉันยังไม่ได้ส่งข้อความ', why: W('Negative: have not + participle + … + yet.', 'ปฏิเสธ: have not + past participle + … + yet') }
          ],
          translate: [
            { th: 'ฉันเพิ่งดาวน์โหลดแอปใหม่', a: ['I have just downloaded a new app', "I've just downloaded a new app"], why: W('เพิ่ง = have just.', 'เพิ่ง = have just') },
            { th: 'คุณอัปเดตโทรศัพท์แล้วหรือยัง', a: ['Have you updated your phone yet'], why: W('หรือยัง = yet at the end.', 'หรือยัง = yet ท้ายประโยค') },
            { th: 'เธอชาร์จแบตเตอรี่แล้ว', a: ['She has already charged the battery', "She's already charged the battery"], why: W('แล้ว = already.', 'แล้ว = already') },
            { th: 'เรายังไม่ได้ส่งข้อความ', a: ['We have not sent the message yet', "We haven't sent the message yet"], why: W('ยังไม่ = have not … yet.', 'ยังไม่ = have not … yet') }
          ],
          free: {
            prompt: W('Write 3 sentences about things you have just done, have already done or have not done yet today.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่คุณเพิ่งทำ ทำไปแล้ว หรือยังไม่ได้ทำวันนี้'),
            sample: 'I have just charged my phone. I have already eaten lunch. I have not finished my homework yet.',
            checklist: [
              W('I used just, already or yet.', 'ฉันใช้ just, already หรือ yet'),
              W('I used have / has + past participle.', 'ฉันใช้ have / has + past participle'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I have just downloaded a new app.', 'Have you updated your phone yet?', 'I have already charged the battery.', 'I have not sent the message yet.', 'My phone needs an update.'],
          question: { q: 'What do you use your phone for?', sample: 'I use my phone to send messages and learn English.' }
        }
      },

      /* ================= Unit 10 ================= */
      {
        id: 'a2u10', title: 'Holidays & Celebrations', grammar: 'will / might',
        brief: {
          vocab: {
            goal: W('Learn 12 words for festivals and celebrations.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับเทศกาลและการเฉลิมฉลอง'),
            points: [
              W('Events: festival, parade, wedding, party. Things: gift, costume, fireworks, cake.', 'งาน: festival (เทศกาล), parade (ขบวนพาเหรด), wedding (งานแต่งงาน), party (งานเลี้ยง) สิ่งของ: gift (ของขวัญ), costume (เครื่องแต่งกาย), fireworks (พลุ), cake (เค้ก)'),
              W('People and papers: guest, invitation. Actions: celebrate, decorate.', 'คนและกระดาษ: guest (แขก), invitation (บัตรเชิญ) การกระทำ: celebrate (ฉลอง), decorate (ตกแต่ง)')
            ]
          },
          listening: {
            goal: W('Understand two friends talking about a festival.', 'เข้าใจเพื่อนสองคนที่คุยเรื่องเทศกาล'),
            points: [
              W('Listen for “will” (sure) and “might” (not sure).', 'ฟัง “will” (แน่ใจ) และ “might” (ไม่แน่ใจ)'),
              W('Listen for times and the weather.', 'ฟังเวลาและสภาพอากาศ')
            ]
          },
          reading: {
            goal: W('Read a text about New Year traditions (about 140 words).', 'อ่านบทความเกี่ยวกับประเพณีวันปีใหม่ (ประมาณ 140 คำ)'),
            points: [
              W('Text structure: (1) the festival, (2) preparation, (3) the big night, (4) hopes for the future.', 'โครงสร้าง: (1) เทศกาล (2) การเตรียมตัว (3) คืนสำคัญ (4) ความหวังในอนาคต'),
              W('Separate what is sure (will) from what is possible (might).', 'แยกสิ่งที่แน่นอน (will) ออกจากสิ่งที่เป็นไปได้ (might)')
            ]
          },
          writing: {
            goal: W('Write about the future with will and might.', 'เขียนเรื่องอนาคตด้วย will และ might'),
            points: [
              W('will + base verb = sure or a promise: I will wear a red dress.', 'will + กริยาช่องเดิม = แน่ใจหรือสัญญา: I will wear a red dress. (ฉันจะใส่ชุดสีแดง)'),
              W('might + base verb = it is possible: It might rain tomorrow.', 'might + กริยาช่องเดิม = เป็นไปได้: It might rain tomorrow. (พรุ่งนี้ฝนอาจจะตก)'),
              W('Questions: Will you come? Short answers: Yes, I will. / No, I won’t.', 'คำถาม: Will you come? (คุณจะมาไหม) คำตอบสั้น: Yes, I will. / No, I won’t.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about plans and possibilities for a celebration.', 'พูดเรื่องแผนและความเป็นไปได้ของงานเฉลิมฉลอง'),
            points: [
              W('Stress “will” when you are sure: I WILL come!', 'เน้น “will” เมื่อแน่ใจ: I WILL come!'),
              W('Use “might” softly when you are not sure.', 'พูด “might” เบาๆ เมื่อไม่แน่ใจ')
            ]
          }
        },
        vocab: [
          { w: 'celebrate', th: 'ฉลอง เฉลิมฉลอง', en: 'to do something special for a happy day', e: '🎉', ex: 'We celebrate my birthday with a big dinner.', exTh: 'เราฉลองวันเกิดของฉันด้วยมื้อเย็นใหญ่' },
          { w: 'festival', th: 'เทศกาล งานเทศกาล', en: 'a special time with events for many people', e: '🎪', ex: 'The festival lasts for three days.', exTh: 'งานเทศกาลจัดสามวัน' },
          { w: 'tradition', th: 'ประเพณี', en: 'a custom that families or countries keep for many years', e: '🏮', ex: 'It is a family tradition to eat together.', exTh: 'เป็นประเพณีของครอบครัวที่จะกินข้าวด้วยกัน' },
          { w: 'gift', th: 'ของขวัญ', en: 'something you give to a person', e: '🎁', ex: 'She gave me a beautiful gift.', exTh: 'เธอให้ของขวัญที่สวยงามแก่ฉัน' },
          { w: 'decorate', th: 'ตกแต่ง', en: 'to make a place look nice with colourful things', e: '🎊', ex: 'We decorate the house with lights.', exTh: 'เราตกแต่งบ้านด้วยไฟประดับ' },
          { w: 'fireworks', th: 'พลุ ดอกไม้ไฟ', en: 'bright lights and noise in the sky at a celebration', e: '🎆', ex: 'The fireworks start at midnight.', exTh: 'พลุเริ่มตอนเที่ยงคืน' },
          { w: 'parade', th: 'ขบวนพาเหรด', en: 'a line of people who walk through the streets', e: '🥁', ex: 'Children walk in the parade in colourful clothes.', exTh: 'เด็กๆ เดินในขบวนพาเหรดด้วยเสื้อผ้าสีสันสดใส' },
          { w: 'costume', th: 'เครื่องแต่งกาย ชุดแฟนซี', en: 'special clothes for a party or a play', e: '🎭', ex: 'He is wearing a funny costume.', exTh: 'เขากำลังใส่ชุดแฟนซีตลกๆ' },
          { w: 'guest', th: 'แขก ผู้ได้รับเชิญ', en: 'a person who is invited to your home or party', e: '🧑‍🤝‍🧑', ex: 'Every guest brought a small present.', exTh: 'แขกทุกคนนำของขวัญเล็กๆ มา' },
          { w: 'cake', th: 'เค้ก', en: 'a sweet food that you bake for a party', e: '🎂', ex: 'We eat a big cake at the festival.', exTh: 'เรากินเค้กก้อนใหญ่ในงานเทศกาล' },
          { w: 'wedding', th: 'งานแต่งงาน', en: 'a ceremony when two people get married', e: '💒', ex: 'My cousin’s wedding is in June.', exTh: 'งานแต่งงานของลูกพี่ลูกน้องฉันอยู่ในเดือนมิถุนายน' },
          { w: 'invitation', th: 'บัตรเชิญ คำเชิญ', en: 'a request to come to an event', e: '💌', ex: 'I got an invitation to her party.', exTh: 'ฉันได้รับคำเชิญไปงานปาร์ตี้ของเธอ' }
        ],
        listening: {
          title: 'Festival Plans',
          text: 'Anna: Are you ready for the festival this weekend, Ben?\nBen: Almost. I might wear a costume, but I’m not sure yet.\nAnna: I’ll wear my red dress. Will you come to the parade?\nBen: Yes, I will. It will start at four o’clock. And there might be fireworks at night.\nAnna: The weather forecast says it might rain, so I’ll take an umbrella.\nBen: Good idea. My parents will come too. They will bring some food for a family dinner.\nAnna: That will be lovely. I’m sure everybody will have a great time.',
          textTh: 'แอนนา: เบน เธอพร้อมสำหรับเทศกาลสุดสัปดาห์นี้หรือยัง\nเบน: เกือบแล้ว ฉันอาจจะใส่ชุดแฟนซี แต่ยังไม่แน่ใจ\nแอนนา: ฉันจะใส่ชุดสีแดง เธอจะมาดูขบวนพาเหรดไหม\nเบน: มาสิ ขบวนจะเริ่มตอนสี่โมงเย็น และตอนกลางคืนอาจมีพลุด้วย\nแอนนา: พยากรณ์อากาศบอกว่าฝนอาจตก ฉันก็เลยจะพกร่ม\nเบน: ความคิดดี พ่อแม่ของฉันจะมาด้วย ท่านจะเอาอาหารมาสำหรับมื้อเย็นของครอบครัว\nแอนนา: น่ารักจัง ฉันมั่นใจว่าทุกคนจะสนุกมาก',
          gist: 'Anna and Ben talk about the festival this weekend: the parade, the weather, a costume and a family dinner.',
          questions: [
            { t: 'mc', q: 'When is the festival?', o: ['This weekend', 'Next month', 'Tomorrow night', 'Next year'], a: 0, why: W('“…the festival this weekend.”', '“…the festival this weekend.” (เทศกาลสุดสัปดาห์นี้)') },
            { t: 'tf', q: 'Ben is sure he will wear a costume.', a: false, why: W('Ben says “I might wear a costume, but I’m not sure yet.”', 'เบนพูดว่า “I might wear a costume, but I’m not sure yet.” (อาจจะใส่ แต่ยังไม่แน่ใจ)') },
            { t: 'mc', q: 'What will Anna wear?', o: ['A costume', 'Her red dress', 'A hat', 'A coat'], a: 1, why: W('“I’ll wear my red dress.”', '“I’ll wear my red dress.” (ฉันจะใส่ชุดสีแดง)') },
            { t: 'mc', q: 'What time will the parade start?', o: ['At two', 'At three', 'At four', 'At five'], a: 2, why: W('“It will start at four o’clock.”', '“It will start at four o’clock.” (จะเริ่มตอนสี่โมงเย็น)') },
            { t: 'mc', q: 'What might happen at night?', o: ['There might be fireworks.', 'There might be a storm.', 'There might be a concert.', 'There might be a football match.'], a: 0, why: W('“…there might be fireworks at night.”', '“…there might be fireworks at night.” (ตอนกลางคืนอาจมีพลุ)') },
            { t: 'mc', q: 'What does the weather forecast say?', o: ['It might rain.', 'It will be sunny.', 'It will snow.', 'It will be windy.'], a: 0, why: W('“…it might rain.”', '“…it might rain.” (ฝนอาจตก)') },
            { t: 'mc', q: 'What will Anna take?', o: ['An umbrella', 'A hat', 'A camera', 'A coat'], a: 0, why: W('“…so I’ll take an umbrella.”', '“…so I’ll take an umbrella.” (ฉันจะพกร่ม)') },
            { t: 'tf', q: 'Ben’s parents will come to the festival.', a: true, why: W('“My parents will come too.”', '“My parents will come too.” (พ่อแม่ของฉันจะมาด้วย)') },
            { t: 'mc', q: 'What will Ben’s parents bring?', o: ['Some food', 'Some gifts', 'Some costumes', 'Some umbrellas'], a: 0, why: W('“They will bring some food for a family dinner.”', '“They will bring some food for a family dinner.” (จะเอาอาหารมาสำหรับมื้อเย็นของครอบครัว)') },
            { t: 'tf', q: 'Anna thinks everybody will have a great time.', a: true, why: W('“I’m sure everybody will have a great time.”', '“I’m sure everybody will have a great time.” (มั่นใจว่าทุกคนจะสนุก)') }
          ],
          dictation: ['It might rain tomorrow.', 'I will wear a red dress.', 'There might be fireworks tonight.', 'We will celebrate with a big dinner.']
        },
        reading: {
          title: 'New Year Traditions',
          text: 'In many countries people celebrate the New Year with special traditions. In my family, we decorate the house with flowers and lights a week before the festival. On the last night of the year, we have a big family dinner. All our relatives will come, and my grandmother will cook her famous soup. After dinner, we will watch the fireworks in the city centre. There might be a lot of people, so we will leave early. At midnight, we will wish each other good luck. Last year my little cousin fell asleep before the fireworks, so this year we think he might stay awake. It might rain, so we will take our umbrellas. I hope the weather will be good. Whatever happens, I know we will have a wonderful time together.',
          textTh: 'ในหลายประเทศผู้คนฉลองปีใหม่ด้วยประเพณีพิเศษ ในครอบครัวของฉัน เราตกแต่งบ้านด้วยดอกไม้และไฟประดับหนึ่งสัปดาห์ก่อนเทศกาล คืนสุดท้ายของปี เรามีมื้อเย็นใหญ่ของครอบครัว ญาติทุกคนจะมา และคุณยายจะทำซุปที่มีชื่อเสียงของท่าน หลังมื้อเย็น เราจะไปดูพลุที่ใจกลางเมือง อาจมีคนมากมาย เราจึงจะออกเดินทางแต่เนิ่นๆ ตอนเที่ยงคืน เราจะอวยพรให้โชคดีแก่กันและกัน ปีที่แล้วลูกพี่ลูกน้องตัวเล็กของฉันหลับก่อนดูพลุ ปีนี้เราจึงคิดว่าเขาอาจจะตื่นอยู่ได้ ฝนอาจตก เราจึงจะพกร่ม ฉันหวังว่าอากาศจะดี ไม่ว่าจะเกิดอะไรขึ้น ฉันรู้ว่าเราจะมีช่วงเวลาที่ยอดเยี่ยมด้วยกัน',
          gist: 'The writer’s family decorates the house, has a big family dinner, and watches the New Year fireworks together.',
          tip: W('will + base verb = sure or planned: My grandmother will cook soup. might + base verb = possible but not sure: It might rain. Compare: It will rain (sure) / It might rain (maybe).', 'will + กริยาช่องเดิม = แน่ใจหรือวางแผนไว้: My grandmother will cook soup. (คุณยายจะทำซุป) might + กริยาช่องเดิม = เป็นไปได้แต่ไม่แน่ใจ: It might rain. (ฝนอาจตก) เทียบ: It will rain (แน่ใจ) / It might rain (บางที)'),
          questions: [
            { t: 'mc', q: 'When does the family decorate the house?', o: ['A week before the festival', 'On the last night', 'The day after', 'A month before'], a: 0, why: W('“…a week before the festival.”', '“…a week before the festival.” (หนึ่งสัปดาห์ก่อนเทศกาล)') },
            { t: 'mc', q: 'What do they decorate the house with?', o: ['Flowers and lights', 'Paper and balloons', 'Pictures', 'Gifts'], a: 0, why: W('“…with flowers and lights.”', '“…with flowers and lights.” (ด้วยดอกไม้และไฟประดับ)') },
            { t: 'mc', q: 'What will the grandmother cook?', o: ['Her famous soup', 'A big cake', 'Rice and fish', 'A salad'], a: 0, why: W('“…my grandmother will cook her famous soup.”', '“…my grandmother will cook her famous soup.” (คุณยายจะทำซุปที่มีชื่อเสียง)') },
            { t: 'mc', q: 'What will they do after dinner?', o: ['Watch the fireworks', 'Go to bed', 'Play games', 'Visit friends'], a: 0, why: W('“After dinner, we will watch the fireworks.”', '“After dinner, we will watch the fireworks.” (หลังมื้อเย็นจะไปดูพลุ)') },
            { t: 'mc', q: 'Why will they leave early?', o: ['There might be a lot of people.', 'It will rain.', 'They are tired.', 'The dinner is late.'], a: 0, why: W('“There might be a lot of people, so we will leave early.”', '“There might be a lot of people, so we will leave early.” (อาจมีคนมาก จึงจะออกแต่เช้า)') },
            { t: 'tf', q: 'At midnight they will wish each other good luck.', a: true, why: W('“At midnight, we will wish each other good luck.”', '“At midnight, we will wish each other good luck.” (ตอนเที่ยงคืนจะอวยพรให้โชคดี)') },
            { t: 'mc', q: 'What happened to the little cousin last year?', o: ['He fell asleep before the fireworks.', 'He got lost.', 'He was ill.', 'He did not come.'], a: 0, why: W('“…fell asleep before the fireworks.”', '“…fell asleep before the fireworks.” (หลับก่อนดูพลุ)') },
            { t: 'tf', q: 'The writer is sure that it will rain.', a: false, why: W('“It might rain” means maybe.', '“It might rain” แปลว่า บางที ไม่ได้แน่ใจ') },
            { t: 'mc', q: 'What will they take because it might rain?', o: ['Umbrellas', 'Coats', 'Hats', 'Nothing'], a: 0, why: W('“…so we will take our umbrellas.”', '“…so we will take our umbrellas.” (จึงจะพกร่ม)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['It might rain tomorrow.', 'It might to rain tomorrow.', 'It mights rain tomorrow.', 'It might raining tomorrow.'], a: 0, why: W('After “might” we use the base verb: rain.', 'หลัง “might” ใช้กริยาช่องเดิม: rain') }
          ]
        },
        writing: {
          fills: [
            { q: 'It ___ rain tomorrow. (maybe)', a: ['might'], why: W('“Might” = possible, not sure.', '“might” = เป็นไปได้ ไม่แน่ใจ') },
            { q: 'I ___ call you tonight. (promise)', a: ['will'], why: W('A promise: will.', 'คำสัญญา: will') },
            { q: 'She ___ come to the party. (not sure)', a: ['might'], why: W('Not sure: might.', 'ไม่แน่ใจ: might') },
            { q: 'We ___ decorate the house on Friday. (sure)', a: ['will'], why: W('A sure plan: will.', 'แผนที่แน่นอน: will') },
            { q: 'There ___ be fireworks. (perhaps)', a: ['might'], why: W('Perhaps = might.', 'บางที = might') },
            { q: 'I do not know. I ___ wear a costume.', a: ['might'], why: W('“I do not know” → might.', '“I do not know” → might') },
            { q: 'Will you come? Yes, I ___.', a: ['will'], why: W('Short answer: Yes, I will.', 'คำตอบสั้น: Yes, I will.') },
            { q: 'He ___ not forget your birthday. (sure)', a: ['will'], why: W('Sure about the future: will not.', 'แน่ใจเรื่องอนาคต: will not') }
          ],
          orders: [
            { s: 'It might rain tomorrow.', th: 'พรุ่งนี้ฝนอาจจะตก', why: W('Subject + might + base verb + time.', 'ประธาน + might + กริยาช่องเดิม + เวลา') },
            { s: 'I will wear a red dress.', th: 'ฉันจะใส่ชุดสีแดง', why: W('Subject + will + base verb + …', 'ประธาน + will + กริยาช่องเดิม + …') },
            { s: 'Will you come to the parade?', th: 'คุณจะมางานพาเหรดไหม', why: W('Question: Will + subject + base verb + …?', 'คำถาม: Will + ประธาน + กริยาช่องเดิม + …?') },
            { s: 'There might be fireworks tonight.', th: 'คืนนี้อาจมีพลุ', why: W('There + might be + noun.', 'There + might be + คำนาม') }
          ],
          translate: [
            { th: 'พรุ่งนี้ฝนอาจจะตก', a: ['It might rain tomorrow', 'Tomorrow it might rain'], why: W('อาจจะ = might.', 'อาจจะ = might') },
            { th: 'ฉันจะใส่ชุดสีแดง', a: ['I will wear a red dress', "I'll wear a red dress", 'I will wear my red dress', "I'll wear my red dress"], why: W('จะ (sure) = will.', 'จะ (แน่ใจ) = will') },
            { th: 'คุณจะมางานพาเหรดไหม', a: ['Will you come to the parade'], why: W('Question with will: Will you …?', 'คำถามด้วย will: Will you …?') },
            { th: 'คืนนี้อาจมีพลุ', a: ['There might be fireworks tonight', 'Tonight there might be fireworks'], why: W('อาจมี = there might be.', 'อาจมี = there might be') }
          ],
          free: {
            prompt: W('Write 3 sentences about a celebration. Say what will happen and what might happen.', 'เขียน 3 ประโยคเกี่ยวกับงานเฉลิมฉลอง บอกสิ่งที่จะเกิดขึ้นและสิ่งที่อาจเกิดขึ้น'),
            sample: 'My family will have a big dinner. My cousin might bring a cake. It might rain, so we will stay inside.',
            checklist: [
              W('I used will for something sure.', 'ฉันใช้ will กับสิ่งที่แน่นอน'),
              W('I used might for something possible.', 'ฉันใช้ might กับสิ่งที่เป็นไปได้'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['It might rain tomorrow.', 'I will wear a red dress.', 'Will you come to the festival?', 'There might be fireworks tonight.', 'We will celebrate with a big dinner.'],
          question: { q: 'How do you celebrate your birthday?', sample: 'I have dinner with my family and we eat a cake.' }
        }
      },

      /* ================= Unit 11 ================= */
      {
        id: 'a2u11', title: 'Nature & Environment', grammar: 'first conditional',
        brief: {
          vocab: {
            goal: W('Learn 12 words about nature and protecting the environment.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับธรรมชาติและการรักษาสิ่งแวดล้อม'),
            points: [
              W('Problems: pollution, rubbish, plastic, waste.', 'ปัญหา: pollution (มลพิษ), rubbish (ขยะ), plastic (พลาสติก), waste (ของเสีย)'),
              W('Solutions: recycle, protect, energy.', 'ทางออก: recycle (รีไซเคิล), protect (ปกป้อง), energy (พลังงาน)')
            ]
          },
          listening: {
            goal: W('Understand a talk about how to help the planet.', 'เข้าใจบทสนทนาเรื่องวิธีช่วยโลก'),
            points: [
              W('Listen for “If + present, … will + verb”.', 'ฟังโครงสร้าง “If + present, … will + กริยา”'),
              W('Listen for each person’s idea and the result.', 'ฟังความคิดของแต่ละคนและผลที่ตามมา')
            ]
          },
          reading: {
            goal: W('Read a text about a town that becomes greener (about 140 words).', 'อ่านบทความเกี่ยวกับเมืองที่เขียวขึ้น (ประมาณ 140 คำ)'),
            points: [
              W('Text structure: (1) the problem, (2) the plan, (3) what people do, (4) the results.', 'โครงสร้าง: (1) ปัญหา (2) แผน (3) สิ่งที่คนทำ (4) ผลลัพธ์'),
              W('Find the conditional sentences: “If … , … will …”.', 'หาประโยคเงื่อนไข: “If … , … will …”')
            ]
          },
          writing: {
            goal: W('Write about possible future results with the first conditional.', 'เขียนผลที่อาจเกิดขึ้นในอนาคตด้วย first conditional'),
            points: [
              W('If + present simple, … will + base verb: If it rains, I will take the bus.', 'If + present simple, … will + กริยาช่องเดิม: If it rains, I will take the bus. (ถ้าฝนตก ฉันจะนั่งรถบัส)'),
              W('Do not use “will” after “if”: If we recycle, there will be less rubbish.', 'ไม่ใช้ “will” หลัง “if”: If we recycle, there will be less rubbish. (ถ้าเรารีไซเคิล จะมีขยะน้อยลง)'),
              W('The two parts can change places: I will take the bus if it rains.', 'สองส่วนสลับที่กันได้: I will take the bus if it rains.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about what you will do to help the environment.', 'พูดเรื่องสิ่งที่คุณจะทำเพื่อช่วยสิ่งแวดล้อม'),
            points: [
              W('Pause after the “if” part: If it rains, … I will take the bus.', 'หยุดสั้นๆ หลังส่วน “if”: If it rains, … I will take the bus.'),
              W('Stress the key words: recycle, rubbish.', 'เน้นคำสำคัญ: recycle, rubbish')
            ]
          }
        },
        vocab: [
          { w: 'environment', th: 'สิ่งแวดล้อม', en: 'the air, water and land around us', e: '🌍', ex: 'We must protect the environment.', exTh: 'เราต้องปกป้องสิ่งแวดล้อม' },
          { w: 'pollution', th: 'มลพิษ', en: 'dirty air, water or land', e: '🏭', ex: 'There is a lot of pollution in big cities.', exTh: 'ในเมืองใหญ่มีมลพิษมาก' },
          { w: 'recycle', th: 'รีไซเคิล นำกลับมาใช้ใหม่', en: 'to use old things again', e: '♻️', ex: 'We recycle paper and glass at home.', exTh: 'เรารีไซเคิลกระดาษและแก้วที่บ้าน' },
          { w: 'waste', th: 'ขยะ ของเสีย', en: 'things that people throw away', e: '🗑️', ex: 'Plastic waste is a big problem.', exTh: 'ขยะพลาสติกเป็นปัญหาใหญ่' },
          { w: 'plastic', th: 'พลาสติก', en: 'a light material used for bags and bottles', e: '🛍️', ex: 'Please do not use plastic bags.', exTh: 'กรุณาอย่าใช้ถุงพลาสติก' },
          { w: 'energy', th: 'พลังงาน', en: 'power for light, heat and machines', e: '⚡', ex: 'Solar panels give us clean energy.', exTh: 'แผงโซลาร์ให้พลังงานสะอาดแก่เรา' },
          { w: 'forest', th: 'ป่า', en: 'a large area with many trees', e: '🌲', ex: 'We walked through the forest for two hours.', exTh: 'เราเดินผ่านป่าเป็นเวลาสองชั่วโมง' },
          { w: 'tree', th: 'ต้นไม้', en: 'a tall plant with a thick stem and leaves', e: '🌳', ex: 'There is a big tree in the park.', exTh: 'มีต้นไม้ใหญ่ในสวนสาธารณะ' },
          { w: 'protect', th: 'ปกป้อง คุ้มครอง', en: 'to keep something safe', e: '🛡️', ex: 'We must protect nature for our children.', exTh: 'เราต้องปกป้องธรรมชาติเพื่อลูกหลาน' },
          { w: 'planet', th: 'ดาวเคราะห์ โลก', en: 'a large round object in space, like Earth', e: '🪐', ex: 'Earth is our home planet.', exTh: 'โลกคือดาวเคราะห์บ้านของเรา' },
          { w: 'rubbish', th: 'ขยะ เศษขยะ', en: 'things you throw in the bin', e: '🚮', ex: 'Please put your rubbish in the bin.', exTh: 'กรุณาทิ้งขยะลงถัง' },
          { w: 'nature', th: 'ธรรมชาติ', en: 'plants, animals and everything not made by people', e: '🦋', ex: 'I love walking in nature.', exTh: 'ฉันชอบเดินเล่นในธรรมชาติ' }
        ],
        listening: {
          title: 'Saving the Planet',
          text: 'Lisa: If we recycle more, there will be less rubbish.\nTom: That’s true. If I use a cloth bag instead of plastic, I’ll save money too.\nLisa: And if you walk to work, you won’t make pollution.\nTom: But if it rains, I’ll take the bus!\nLisa: That’s fine. If everyone does a little, we’ll protect our planet.\nTom: Will you join the clean-up day on Saturday?\nLisa: Yes. If the weather is good, we’ll clean the forest near the river.',
          textTh: 'ลิซ่า: ถ้าเรารีไซเคิลมากขึ้น จะมีขยะน้อยลง\nทอม: จริง ถ้าฉันใช้ถุงผ้าแทนถุงพลาสติก ฉันก็จะประหยัดเงินด้วย\nลิซ่า: และถ้าเธอเดินไปทำงาน เธอก็จะไม่สร้างมลพิษ\nทอม: แต่ถ้าฝนตก ฉันจะนั่งรถบัส!\nลิซ่า: ไม่เป็นไร ถ้าทุกคนทำคนละนิด เราจะปกป้องโลกของเราได้\nทอม: เธอจะไปวันทำความสะอาดวันเสาร์ไหม\nลิซ่า: ไปสิ ถ้าอากาศดี เราจะไปทำความสะอาดป่าใกล้แม่น้ำ',
          gist: 'Lisa and Tom talk about small ways to help the planet and a clean-up day on Saturday.',
          questions: [
            { t: 'mc', q: 'What will happen if we recycle more?', o: ['There will be less rubbish.', 'There will be more plastic.', 'It will cost more money.', 'Nothing will change.'], a: 0, why: W('“If we recycle more, there will be less rubbish.”', '“If we recycle more, there will be less rubbish.” (ถ้ารีไซเคิลมากขึ้นจะมีขยะน้อยลง)') },
            { t: 'mc', q: 'What will Tom use instead of plastic?', o: ['A cloth bag', 'A paper box', 'A basket', 'A big bottle'], a: 0, why: W('“…a cloth bag instead of plastic.”', '“…a cloth bag instead of plastic.” (ถุงผ้าแทนพลาสติก)') },
            { t: 'mc', q: 'What else will Tom save?', o: ['Money', 'Time', 'Water', 'Energy'], a: 0, why: W('“I’ll save money too.”', '“I’ll save money too.” (ฉันจะประหยัดเงินด้วย)') },
            { t: 'mc', q: 'What does Lisa say about walking to work?', o: ['You won’t make pollution.', 'It takes too long.', 'It is dangerous.', 'It costs money.'], a: 0, why: W('“If you walk to work, you won’t make pollution.”', '“If you walk to work, you won’t make pollution.” (ถ้าเดินไปทำงานจะไม่สร้างมลพิษ)') },
            { t: 'mc', q: 'What will Tom do if it rains?', o: ['Take the bus', 'Stay at home', 'Take a taxi', 'Walk anyway'], a: 0, why: W('“If it rains, I’ll take the bus!”', '“If it rains, I’ll take the bus!” (ถ้าฝนตกจะนั่งรถบัส)') },
            { t: 'tf', q: 'Lisa thinks taking the bus is fine.', a: true, why: W('Lisa says “That’s fine.”', 'ลิซ่าพูดว่า “That’s fine.” (ไม่เป็นไร)') },
            { t: 'mc', q: 'What will happen if everyone does a little?', o: ['We will protect our planet.', 'We will have more rubbish.', 'We will be tired.', 'Nothing will happen.'], a: 0, why: W('“If everyone does a little, we’ll protect our planet.”', '“If everyone does a little, we’ll protect our planet.” (ถ้าทุกคนทำคนละนิด เราจะปกป้องโลกได้)') },
            { t: 'mc', q: 'When is the clean-up day?', o: ['On Saturday', 'On Sunday', 'On Friday', 'Next month'], a: 0, why: W('“…the clean-up day on Saturday.”', '“…the clean-up day on Saturday.” (วันทำความสะอาดวันเสาร์)') },
            { t: 'mc', q: 'Where will Lisa clean if the weather is good?', o: ['The forest near the river', 'The beach', 'The school', 'The market'], a: 0, why: W('“…we’ll clean the forest near the river.”', '“…we’ll clean the forest near the river.” (ทำความสะอาดป่าใกล้แม่น้ำ)') },
            { t: 'tf', q: 'Lisa will not join the clean-up day.', a: false, why: W('Lisa says “Yes.”', 'ลิซ่าตอบว่า “Yes.” (ไปสิ)') }
          ],
          dictation: ['If we recycle, there will be less rubbish.', 'If it rains, I will take the bus.', 'We must protect the planet.', 'Please do not use plastic bags.']
        },
        reading: {
          title: 'A Greener Town',
          text: 'Last year the town of Green Valley had a big problem with rubbish and pollution. The mayor said, “If we do nothing, the river will become dirty and the forest will get smaller.” So the people made a plan. If you walk or ride a bike to work, you get a small prize. If a family recycles for a month, the town gives them free plants for the garden. The shops stopped giving plastic bags, so customers bring their own bags now. Every Saturday, helpers clean the forest. If more people join them, the work will finish earlier, and they can have a picnic together. After one year, the air is cleaner and the river is clearer. “If we continue like this,” says the mayor, “our town will be an example for the whole country.”',
          textTh: 'ปีที่แล้วเมืองกรีนวัลเลย์มีปัญหาใหญ่เรื่องขยะและมลพิษ นายกเทศมนตรีกล่าวว่า “ถ้าเราไม่ทำอะไรเลย แม่น้ำจะสกปรกและป่าจะเล็กลง” ผู้คนจึงทำแผนขึ้นมา ถ้าคุณเดินหรือปั่นจักรยานไปทำงาน คุณจะได้รางวัลเล็กๆ ถ้าครอบครัวรีไซเคิลครบหนึ่งเดือน เมืองจะให้ต้นไม้ฟรีสำหรับสวน ร้านค้าเลิกแจกถุงพลาสติก ลูกค้าจึงนำถุงมาเอง ทุกวันเสาร์ผู้ช่วยไปทำความสะอาดป่า ถ้ามีคนมาร่วมมากขึ้น งานจะเสร็จเร็วขึ้น และพวกเขาจะได้ปิกนิกด้วยกัน หลังจากหนึ่งปี อากาศสะอาดขึ้นและแม่น้ำใสขึ้น นายกเทศมนตรีกล่าวว่า “ถ้าเรายังทำต่อไปแบบนี้ เมืองของเราจะเป็นตัวอย่างให้ทั้งประเทศ”',
          gist: 'Green Valley had rubbish and pollution problems. The people made a plan, and after a year the air and the river are cleaner.',
          tip: W('First conditional: If + present simple, … will + base verb. If you walk to work, you get a prize. If more people join, the work will finish earlier. Never use will after if.', 'first conditional: If + present simple, … will + กริยาช่องเดิม If you walk to work, you get a prize. (ถ้าเดินไปทำงานจะได้รางวัล) If more people join, the work will finish earlier. (ถ้ามีคนมาร่วมมากขึ้นงานจะเสร็จเร็วขึ้น) ห้ามใช้ will หลัง if'),
          questions: [
            { t: 'mc', q: 'What was the town’s problem?', o: ['Rubbish and pollution', 'Not enough water', 'Too many cars only', 'No forest'], a: 0, why: W('“…a big problem with rubbish and pollution.”', '“…a big problem with rubbish and pollution.” (ปัญหาใหญ่เรื่องขยะและมลพิษ)') },
            { t: 'mc', q: 'What did the mayor say would happen if they did nothing?', o: ['The river would become dirty.', 'The shops would close.', 'The town would be bigger.', 'Nothing would change.'], a: 0, why: W('“If we do nothing, the river will become dirty and the forest will get smaller.”', '“If we do nothing, the river will become dirty and the forest will get smaller.” (ถ้าไม่ทำอะไร แม่น้ำจะสกปรกและป่าจะเล็กลง)') },
            { t: 'mc', q: 'What do you get if you walk or ride a bike to work?', o: ['A small prize', 'Free plants', 'Free tickets', 'Money'], a: 0, why: W('“…you get a small prize.”', '“…you get a small prize.” (ได้รางวัลเล็กๆ)') },
            { t: 'mc', q: 'What does a family get if it recycles for a month?', o: ['Free plants for the garden', 'A small prize', 'A new bike', 'A cloth bag'], a: 0, why: W('“…the town gives them free plants for the garden.”', '“…the town gives them free plants for the garden.” (เมืองให้ต้นไม้ฟรีสำหรับสวน)') },
            { t: 'tf', q: 'The shops still give plastic bags.', a: false, why: W('“The shops stopped giving plastic bags.”', '“The shops stopped giving plastic bags.” (ร้านค้าเลิกแจกถุงพลาสติก)') },
            { t: 'mc', q: 'What do the helpers do every Saturday?', o: ['Clean the forest', 'Clean the river only', 'Plant trees', 'Build houses'], a: 0, why: W('“Every Saturday, helpers clean the forest.”', '“Every Saturday, helpers clean the forest.” (ทุกวันเสาร์ผู้ช่วยทำความสะอาดป่า)') },
            { t: 'mc', q: 'What will happen if more people join the helpers?', o: ['The work will finish earlier.', 'The forest will be closed.', 'The prize will be bigger.', 'It will take longer.'], a: 0, why: W('“If more people join them, the work will finish earlier.”', '“If more people join them, the work will finish earlier.” (ถ้ามีคนมาร่วมมากขึ้นงานจะเสร็จเร็วขึ้น)') },
            { t: 'tf', q: 'After one year the air is cleaner.', a: true, why: W('“After one year, the air is cleaner…”', '“After one year, the air is cleaner…” (หลังหนึ่งปีอากาศสะอาดขึ้น)') },
            { t: 'mc', q: 'What does the mayor hope the town will be?', o: ['An example for the whole country', 'The biggest town', 'A famous city', 'A tourist place'], a: 0, why: W('“…our town will be an example for the whole country.”', '“…our town will be an example for the whole country.” (เมืองจะเป็นตัวอย่างให้ทั้งประเทศ)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['If it rains, I will stay home.', 'If it will rain, I will stay home.', 'If it rains, I stay will home.', 'If rains, I will stay home.'], a: 0, why: W('After “if” we use the present simple, not “will”.', 'หลัง “if” ใช้ present simple ไม่ใช้ “will”') }
          ]
        },
        writing: {
          fills: [
            { q: 'If it rains, I ___ take the bus.', a: ['will', "'ll", '’ll'], why: W('Result part: will + base verb.', 'ส่วนผลลัพธ์: will + กริยาช่องเดิม') },
            { q: 'If you ___ (recycle), there will be less rubbish.', a: ['recycle'], why: W('After “if” use the present simple: recycle.', 'หลัง “if” ใช้ present simple: recycle') },
            { q: 'If we walk, we ___ make pollution.', a: ["won't", 'will not', 'won’t'], why: W('Negative result: will not / won’t.', 'ผลลัพธ์แบบปฏิเสธ: will not / won’t') },
            { q: 'If he ___ (study), he will pass the exam.', a: ['studies'], why: W('With “he” add -s: studies (y → ies).', 'ประธาน “he” เติม -s: studies (y → ies)') },
            { q: 'I will go to the beach if the weather ___ good. (be)', a: ['is'], why: W('After “if” use the present simple: is.', 'หลัง “if” ใช้ present simple: is') },
            { q: 'If you don’t hurry, you ___ miss the bus.', a: ['will'], why: W('Result: will + base verb.', 'ผลลัพธ์: will + กริยาช่องเดิม') },
            { q: 'We will protect the planet if everyone ___. (help)', a: ['helps'], why: W('“Everyone” takes -s: helps.', '“everyone” เติม -s: helps') },
            { q: 'If it ___ sunny tomorrow, we will go out. (be)', a: ['is'], why: W('After “if” use the present simple: is.', 'หลัง “if” ใช้ present simple: is') }
          ],
          orders: [
            { s: 'If it rains, I will take the bus.', th: 'ถ้าฝนตก ฉันจะนั่งรถบัส', why: W('If + present simple, + will + base verb.', 'If + present simple, + will + กริยาช่องเดิม') },
            { s: 'If we recycle, there will be less rubbish.', th: 'ถ้าเรารีไซเคิล จะมีขยะน้อยลง', why: W('Result part: there will be + noun.', 'ส่วนผลลัพธ์: there will be + คำนาม') },
            { s: 'What will you do if it rains?', th: 'คุณจะทำอะไรถ้าฝนตก', why: W('Question: What will + you + do + if + present simple?', 'คำถาม: What will + you + do + if + present simple?') },
            { s: 'We will clean the forest if the weather is good.', th: 'เราจะทำความสะอาดป่าถ้าอากาศดี', why: W('The if-part can come second without a comma.', 'ส่วน if มาทีหลังได้โดยไม่ต้องมีจุลภาค') }
          ],
          translate: [
            { th: 'ถ้าฝนตก ฉันจะนั่งรถบัส', a: ['If it rains, I will take the bus', "If it rains, I'll take the bus", 'If it rains I will take the bus', "If it rains I'll take the bus"], why: W('If + present simple, will + verb.', 'If + present simple, will + กริยา') },
            { th: 'ถ้าเรารีไซเคิล จะมีขยะน้อยลง', a: ['If we recycle, there will be less rubbish', 'If we recycle there will be less rubbish'], why: W('จะมี = there will be.', 'จะมี = there will be') },
            { th: 'ถ้าคุณไม่รีบ คุณจะตกรถ', a: ["If you don't hurry, you will miss the bus", 'If you do not hurry, you will miss the bus', "If you don't hurry you will miss the bus", 'If you do not hurry you will miss the bus'], why: W('Negative if-part: don’t + verb.', 'ส่วน if แบบปฏิเสธ: don’t + กริยา') },
            { th: 'ถ้าอากาศดี เราจะไปป่า', a: ['If the weather is good, we will go to the forest', "If the weather is good, we'll go to the forest", 'If the weather is good we will go to the forest', "If the weather is good we'll go to the forest"], why: W('After “if” use is, not will be.', 'หลัง “if” ใช้ is ไม่ใช่ will be') }
          ],
          free: {
            prompt: W('Write 3 sentences about what you will do to help the environment. Use “if”.', 'เขียน 3 ประโยคเกี่ยวกับสิ่งที่คุณจะทำเพื่อช่วยสิ่งแวดล้อม โดยใช้ “if”'),
            sample: 'If I walk to school, I will not make pollution. If we recycle paper, there will be less rubbish. I will take a cloth bag if I go shopping.',
            checklist: [
              W('I used If + present simple.', 'ฉันใช้ If + present simple'),
              W('I used will + base verb in the result part.', 'ฉันใช้ will + กริยาช่องเดิมในส่วนผลลัพธ์'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['If it rains, I will take the bus.', 'If we recycle, there will be less rubbish.', 'We must protect the planet.', 'Please do not use plastic bags.', 'What will you do if it rains tomorrow?'],
          question: { q: 'What do you do to protect the environment?', sample: 'I recycle paper and I do not use plastic bags.' }
        }
      },

      /* ================= Unit 12 ================= */
      {
        id: 'a2u12', title: 'Feelings & Opinions', grammar: '-ed / -ing, because / so',
        brief: {
          vocab: {
            goal: W('Learn 12 words for feelings and opinions.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับความรู้สึกและความคิดเห็น'),
            points: [
              W('Feelings (-ed): bored, excited, surprised. Things that cause them (-ing): boring, exciting, surprising.', 'ความรู้สึก (-ed): bored, excited, surprised สิ่งที่ทำให้รู้สึก (-ing): boring, exciting, surprising'),
              W('Opinions: opinion, agree, disagree.', 'ความเห็น: opinion (ความคิดเห็น), agree (เห็นด้วย), disagree (ไม่เห็นด้วย)')
            ]
          },
          listening: {
            goal: W('Understand two friends giving opinions about a film.', 'เข้าใจเพื่อนสองคนที่แสดงความเห็นเกี่ยวกับหนัง'),
            points: [
              W('Listen for “because” (the reason) and “so” (the result).', 'ฟัง “because” (เหตุผล) และ “so” (ผลลัพธ์)'),
              W('Listen for who agrees and who disagrees.', 'ฟังว่าใครเห็นด้วยและใครไม่เห็นด้วย')
            ]
          },
          reading: {
            goal: W('Read a text about a school trip and different feelings (about 140 words).', 'อ่านบทความเกี่ยวกับการไปทัศนศึกษาและความรู้สึกที่ต่างกัน (ประมาณ 140 คำ)'),
            points: [
              W('Text structure: (1) the trip, (2) how people felt at first, (3) a problem, (4) a happy ending and an opinion.', 'โครงสร้าง: (1) การเดินทาง (2) ความรู้สึกตอนแรก (3) ปัญหา (4) จบอย่างมีความสุขและความเห็น'),
              W('Notice how feelings change during the story.', 'สังเกตว่าความรู้สึกเปลี่ยนไปอย่างไรในเรื่อง')
            ]
          },
          writing: {
            goal: W('Write about feelings and opinions with -ed / -ing and because / so.', 'เขียนเรื่องความรู้สึกและความเห็นด้วย -ed / -ing และ because / so'),
            points: [
              W('-ed describes how a person feels: I am bored. She was surprised.', '-ed บอกความรู้สึกของคน: I am bored. (ฉันเบื่อ) She was surprised. (เธอประหลาดใจ)'),
              W('-ing describes the thing or person that causes the feeling: The film is boring.', '-ing บอกลักษณะของสิ่งหรือคนที่ทำให้รู้สึก: The film is boring. (หนังน่าเบื่อ)'),
              W('because = the reason · so = the result: I was bored because the film was slow. The film was slow, so I was bored.', 'because = เหตุผล · so = ผลลัพธ์: I was bored because the film was slow. The film was slow, so I was bored.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Give your opinion and say how you feel.', 'บอกความเห็นและความรู้สึกของคุณ'),
            points: [
              W('Start with “In my opinion, …” or “I think …”.', 'เริ่มด้วย “In my opinion, …” หรือ “I think …”'),
              W('Give a reason with “because”.', 'ให้เหตุผลด้วย “because”')
            ]
          }
        },
        vocab: [
          { w: 'bored', th: 'เบื่อ', en: 'not interested; with nothing to do', e: '😑', ex: 'I was bored in the lesson.', exTh: 'ฉันเบื่อในชั่วโมงเรียน' },
          { w: 'boring', th: 'น่าเบื่อ', en: 'not interesting', e: '🥱', ex: 'The film was boring.', exTh: 'หนังเรื่องนั้นน่าเบื่อ' },
          { w: 'excited', th: 'ตื่นเต้น', en: 'very happy about something that will happen', e: '🤩', ex: 'We are excited about the trip.', exTh: 'เราตื่นเต้นกับทริปนี้' },
          { w: 'exciting', th: 'น่าตื่นเต้น', en: 'making you feel excited', e: '🎢', ex: 'It was an exciting match.', exTh: 'เป็นการแข่งขันที่น่าตื่นเต้น' },
          { w: 'surprised', th: 'ประหลาดใจ', en: 'feeling something you did not expect', e: '😲', ex: 'She was surprised by the news.', exTh: 'เธอประหลาดใจกับข่าว' },
          { w: 'surprising', th: 'น่าประหลาดใจ', en: 'not expected', e: '🎭', ex: 'The ending was very surprising.', exTh: 'ตอนจบน่าประหลาดใจมาก' },
          { w: 'worried', th: 'กังวล', en: 'thinking that something bad may happen', e: '😟', ex: 'He is worried about the exam.', exTh: 'เขากังวลเรื่องการสอบ' },
          { w: 'annoyed', th: 'รำคาญ หงุดหงิด', en: 'a little angry', e: '😠', ex: 'I am annoyed because the bus was late.', exTh: 'ฉันหงุดหงิดเพราะรถบัสมาสาย' },
          { w: 'disappointed', th: 'ผิดหวัง', en: 'sad because something was not as good as you hoped', e: '😞', ex: 'I was disappointed with the hotel.', exTh: 'ฉันผิดหวังกับโรงแรม' },
          { w: 'opinion', th: 'ความคิดเห็น', en: 'what you think about something', e: '💭', ex: 'In my opinion, this film is great.', exTh: 'ในความเห็นของฉัน หนังเรื่องนี้ยอดเยี่ยม' },
          { w: 'agree', th: 'เห็นด้วย', en: 'to have the same opinion as someone', e: '👍', ex: 'I agree with you.', exTh: 'ฉันเห็นด้วยกับคุณ' },
          { w: 'disagree', th: 'ไม่เห็นด้วย', en: 'to have a different opinion', e: '👎', ex: 'I disagree. I think it is too expensive.', exTh: 'ฉันไม่เห็นด้วย ฉันคิดว่ามันแพงเกินไป' }
        ],
        listening: {
          title: 'A Film Review',
          text: 'Anna: Did you see the new film last night?\nBen: Yes, I did. In my opinion, it was boring, so I was a bit bored after an hour.\nAnna: Really? I disagree. I thought it was exciting, and I was surprised by the ending.\nBen: Hmm, the ending was surprising, I agree. But the story was too slow, so I was disappointed.\nAnna: I was worried at the beginning because the main character was alone, but it was a great story.\nBen: OK, maybe I’ll watch it again.',
          textTh: 'แอนนา: เธอดูหนังเรื่องใหม่เมื่อคืนไหม\nเบน: ดูสิ ในความเห็นของฉัน มันน่าเบื่อ ฉันเลยเริ่มเบื่อหลังผ่านไปหนึ่งชั่วโมง\nแอนนา: จริงเหรอ ฉันไม่เห็นด้วย ฉันว่ามันน่าตื่นเต้น และฉันประหลาดใจกับตอนจบ\nเบน: อืม ตอนจบน่าประหลาดใจ ฉันเห็นด้วย แต่เนื้อเรื่องช้าเกินไป ฉันเลยผิดหวัง\nแอนนา: ตอนแรกฉันกังวลเพราะตัวเอกอยู่คนเดียว แต่มันเป็นเรื่องที่ดีมาก\nเบน: โอเค บางทีฉันอาจดูอีกรอบ',
          gist: 'Ben thought the film was boring, but Anna thought it was exciting. They both agree the ending was surprising.',
          questions: [
            { t: 'mc', q: 'What did Ben think of the film?', o: ['It was boring.', 'It was exciting.', 'It was funny.', 'It was scary.'], a: 0, why: W('“In my opinion, it was boring.”', '“In my opinion, it was boring.” (ในความเห็นของฉัน มันน่าเบื่อ)') },
            { t: 'mc', q: 'When did Ben start to feel bored?', o: ['After an hour', 'At the start', 'At the end', 'After ten minutes'], a: 0, why: W('“…I was a bit bored after an hour.”', '“…I was a bit bored after an hour.” (เริ่มเบื่อหลังหนึ่งชั่วโมง)') },
            { t: 'tf', q: 'Anna agrees with Ben about the film.', a: false, why: W('Anna says “I disagree.”', 'แอนนาพูดว่า “I disagree.” (ฉันไม่เห็นด้วย)') },
            { t: 'mc', q: 'What did Anna think of the film?', o: ['It was exciting.', 'It was boring.', 'It was too long.', 'It was too slow.'], a: 0, why: W('“I thought it was exciting.”', '“I thought it was exciting.” (ฉันว่ามันน่าตื่นเต้น)') },
            { t: 'mc', q: 'What surprised Anna?', o: ['The ending', 'The actors', 'The music', 'The beginning'], a: 0, why: W('“…I was surprised by the ending.”', '“…I was surprised by the ending.” (ประหลาดใจกับตอนจบ)') },
            { t: 'tf', q: 'Ben agrees that the ending was surprising.', a: true, why: W('“the ending was surprising, I agree.”', '“the ending was surprising, I agree.” (ตอนจบน่าประหลาดใจ ฉันเห็นด้วย)') },
            { t: 'mc', q: 'Why was Ben disappointed?', o: ['The story was too slow.', 'The film was short.', 'The ending was bad.', 'The seats were hard.'], a: 0, why: W('“…the story was too slow, so I was disappointed.”', '“…the story was too slow, so I was disappointed.” (เนื้อเรื่องช้าเกินไป จึงผิดหวัง)') },
            { t: 'mc', q: 'Why was Anna worried at the beginning?', o: ['The main character was alone.', 'The film was boring.', 'She was late.', 'She was tired.'], a: 0, why: W('“I was worried at the beginning because the main character was alone.”', '“I was worried at the beginning because the main character was alone.” (กังวลเพราะตัวเอกอยู่คนเดียว)') },
            { t: 'tf', q: 'Ben says he will never watch the film again.', a: false, why: W('He says “maybe I’ll watch it again.”', 'เขาพูดว่า “maybe I’ll watch it again.” (บางทีอาจดูอีกรอบ)') },
            { t: 'mc', q: 'What does Anna ask first?', o: ['Did you see the new film last night?', 'Did you like the film?', 'Was it boring?', 'Who was in the film?'], a: 0, why: W('Her first question is “Did you see the new film last night?”', 'คำถามแรกของเธอคือ “Did you see the new film last night?”') }
          ],
          dictation: ['The film was boring, so I was bored.', 'I was surprised because the ending was surprising.', 'In my opinion, it was a great film.', 'I disagree with you.']
        },
        reading: {
          title: 'The School Trip',
          text: 'Last weekend our class went on a trip to a science museum. I was very excited because I love science, but my friend Tom was not excited at all. He thought museums were boring. In the first room, there was a surprising experiment with water and fire, and we were all surprised. Tom was bored when the guide talked for a long time, so he looked at his phone. The guide was annoyed because phones are not allowed, and Tom was sorry. After lunch, the trip became more interesting. We built small robots, and Tom was the first to finish his! He was very happy. On the bus home he said, “In my opinion, it was the best trip of the year.” I agreed with him, because we learned a lot and we had fun. I was a little tired, but I was very happy too.',
          textTh: 'สุดสัปดาห์ที่แล้วห้องของเราไปทัศนศึกษาที่พิพิธภัณฑ์วิทยาศาสตร์ ฉันตื่นเต้นมากเพราะฉันรักวิทยาศาสตร์ แต่ทอมเพื่อนของฉันไม่ตื่นเต้นเลย เขาคิดว่าพิพิธภัณฑ์น่าเบื่อ ในห้องแรกมีการทดลองเรื่องน้ำกับไฟที่น่าประหลาดใจ และเราทุกคนประหลาดใจ ทอมเบื่อตอนที่ไกด์พูดนาน เขาจึงมองโทรศัพท์ ไกด์หงุดหงิดเพราะห้ามใช้โทรศัพท์ และทอมรู้สึกผิด หลังอาหารกลางวัน ทริปน่าสนใจขึ้น เราประกอบหุ่นยนต์เล็กๆ และทอมเสร็จก่อนใคร! เขามีความสุขมาก บนรถบัสขากลับเขาพูดว่า “ในความเห็นของผม นี่คือทริปที่ดีที่สุดของปี” ฉันเห็นด้วยกับเขา เพราะเราได้เรียนรู้มากและสนุก ฉันเหนื่อยเล็กน้อย แต่ก็มีความสุขมากด้วย',
          gist: 'On a museum trip, excited Mia and bored Tom change their feelings. At the end, Tom says it was the best trip of the year.',
          tip: W('-ed = how a person feels: I was excited. Tom was bored. -ing = what causes the feeling: an exciting experiment, a boring museum. because = reason, so = result: Tom was bored because the guide talked a lot. The guide talked a lot, so Tom was bored.', '-ed = ความรู้สึกของคน: I was excited. (ฉันตื่นเต้น) Tom was bored. (ทอมเบื่อ) -ing = สิ่งที่ทำให้รู้สึก: an exciting experiment (การทดลองน่าตื่นเต้น), a boring museum (พิพิธภัณฑ์น่าเบื่อ) because = เหตุผล, so = ผลลัพธ์: Tom was bored because the guide talked a lot. The guide talked a lot, so Tom was bored.'),
          questions: [
            { t: 'mc', q: 'Where did the class go?', o: ['To a science museum', 'To a zoo', 'To a park', 'To a factory'], a: 0, why: W('“…a trip to a science museum.”', '“…a trip to a science museum.” (ทัศนศึกษาที่พิพิธภัณฑ์วิทยาศาสตร์)') },
            { t: 'mc', q: 'Why was the writer excited?', o: ['The writer loves science.', 'The writer likes buses.', 'It was a holiday.', 'Tom was coming.'], a: 0, why: W('“I was very excited because I love science.”', '“I was very excited because I love science.” (ตื่นเต้นเพราะรักวิทยาศาสตร์)') },
            { t: 'tf', q: 'Tom was excited about the museum at first.', a: false, why: W('“…Tom was not excited at all.”', '“…Tom was not excited at all.” (ทอมไม่ตื่นเต้นเลย)') },
            { t: 'mc', q: 'What was in the first room?', o: ['A surprising experiment', 'A boring film', 'A robot show', 'A big lunch'], a: 0, why: W('“…a surprising experiment with water and fire.”', '“…a surprising experiment with water and fire.” (การทดลองน่าประหลาดใจเรื่องน้ำกับไฟ)') },
            { t: 'mc', q: 'Why did Tom look at his phone?', o: ['He was bored.', 'He was lost.', 'He was worried.', 'He was hungry.'], a: 0, why: W('“Tom was bored when the guide talked for a long time, so he looked at his phone.”', '“Tom was bored when the guide talked for a long time, so he looked at his phone.” (ทอมเบื่อจึงมองโทรศัพท์)') },
            { t: 'mc', q: 'Why was the guide annoyed?', o: ['Phones are not allowed.', 'The class was late.', 'Tom was noisy.', 'Lunch was ready.'], a: 0, why: W('“The guide was annoyed because phones are not allowed.”', '“The guide was annoyed because phones are not allowed.” (ไกด์หงุดหงิดเพราะห้ามใช้โทรศัพท์)') },
            { t: 'mc', q: 'What did the students build after lunch?', o: ['Small robots', 'A model house', 'A rocket', 'A bridge'], a: 0, why: W('“We built small robots…”', '“We built small robots…” (เราประกอบหุ่นยนต์เล็กๆ)') },
            { t: 'tf', q: 'Tom was the last to finish his robot.', a: false, why: W('“Tom was the first to finish his!”', '“Tom was the first to finish his!” (ทอมเสร็จก่อนใคร)') },
            { t: 'mc', q: 'What was Tom’s opinion at the end?', o: ['It was the best trip of the year.', 'It was the most boring trip.', 'It was too short.', 'It was too tiring.'], a: 0, why: W('“In my opinion, it was the best trip of the year.”', '“In my opinion, it was the best trip of the year.” (เป็นทริปที่ดีที่สุดของปี)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['The museum was boring, so Tom was bored.', 'The museum was bored, so Tom was boring.', 'The museum was boring, because Tom was bored so.', 'Tom was boring because the museum bored.'], a: 0, why: W('-ing for the museum (it causes the feeling), -ed for Tom (he feels it).', '-ing กับพิพิธภัณฑ์ (เป็นสิ่งที่ทำให้รู้สึก) -ed กับทอม (เป็นคนรู้สึก)') }
          ]
        },
        writing: {
          fills: [
            { q: 'The film was ___. I fell asleep. (bore)', a: ['boring'], why: W('The film causes the feeling: boring.', 'หนังเป็นสิ่งที่ทำให้รู้สึก: boring') },
            { q: 'I was ___ because the film was boring. (bore)', a: ['bored'], why: W('You feel the feeling: bored.', 'เราเป็นคนรู้สึก: bored') },
            { q: 'She is ___ about the trip. (excite)', a: ['excited'], why: W('A person feels excited.', 'คนรู้สึกตื่นเต้น: excited') },
            { q: 'It was an ___ match. (excite)', a: ['exciting'], why: W('The match causes the feeling: exciting.', 'การแข่งขันเป็นสิ่งที่ทำให้ตื่นเต้น: exciting') },
            { q: 'I stayed at home ___ it was raining.', a: ['because'], why: W('“Because” gives the reason.', '“because” บอกเหตุผล') },
            { q: 'It was raining, ___ we stayed at home.', a: ['so'], why: W('“So” gives the result.', '“so” บอกผลลัพธ์') },
            { q: 'The news was ___. I did not expect it. (surprise)', a: ['surprising'], why: W('The news causes the feeling: surprising.', 'ข่าวเป็นสิ่งที่ทำให้ประหลาดใจ: surprising') },
            { q: 'I ___ with you. (I have the same opinion)', a: ['agree'], why: W('The same opinion: agree.', 'ความเห็นเหมือนกัน: agree') }
          ],
          orders: [
            { s: 'The film was boring.', th: 'หนังเรื่องนั้นน่าเบื่อ', why: W('Subject + was + adjective-ing.', 'ประธาน + was + adjective-ing') },
            { s: 'I was bored because the film was boring.', th: 'ฉันเบื่อเพราะหนังน่าเบื่อ', why: W('Result + because + reason.', 'ผลลัพธ์ + because + เหตุผล') },
            { s: 'It was raining, so we stayed at home.', th: 'ฝนตก เราจึงอยู่บ้าน', why: W('Reason + so + result.', 'เหตุผล + so + ผลลัพธ์') },
            { s: 'In my opinion, it was a great film.', th: 'ในความเห็นของฉัน มันเป็นหนังที่ยอดเยี่ยม', why: W('Opinion starter: In my opinion, + sentence.', 'ประโยคเริ่มแสดงความเห็น: In my opinion, + ประโยค') }
          ],
          translate: [
            { th: 'หนังเรื่องนี้น่าเบื่อ', a: ['The film was boring', 'This film is boring', 'The film is boring', 'This film was boring'], why: W('น่าเบื่อ = boring (-ing).', 'น่าเบื่อ = boring (-ing)') },
            { th: 'ฉันเบื่อเพราะหนังน่าเบื่อ', a: ['I was bored because the film was boring', 'I am bored because the film is boring'], why: W('เบื่อ = bored; เพราะ = because.', 'เบื่อ = bored; เพราะ = because') },
            { th: 'ฝนตก เราจึงอยู่บ้าน', a: ['It was raining, so we stayed at home', 'It was raining so we stayed at home'], why: W('จึง = so.', 'จึง = so') },
            { th: 'ฉันเห็นด้วยกับคุณ', a: ['I agree with you'], why: W('เห็นด้วย = agree.', 'เห็นด้วย = agree') }
          ],
          free: {
            prompt: W('Write 3 sentences about a film, a trip or a day you remember. Say how you felt and why.', 'เขียน 3 ประโยคเกี่ยวกับหนัง ทริป หรือวันที่คุณจำได้ บอกว่ารู้สึกอย่างไรและเพราะอะไร'),
            sample: 'The film was exciting, so I was very happy. I was tired because the trip was long. In my opinion, it was a great day.',
            checklist: [
              W('I used an -ed and an -ing adjective correctly.', 'ฉันใช้คำคุณศัพท์ -ed และ -ing ถูกต้อง'),
              W('I used because or so.', 'ฉันใช้ because หรือ so'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['The film was boring.', 'I was bored because it was slow.', 'It was raining, so we stayed at home.', 'In my opinion, it was great.', 'I agree with you.'],
          question: { q: 'What is your opinion of the last film you saw?', sample: 'In my opinion, it was exciting because the story was interesting.' }
        }
      },
    ]
  };

  /* ===== A2 level exam bank (Phase 2c) =====
     Same format and rules as the A1 exam: Vocabulary 10, Grammar 10, Reading 2 texts x 4, Listening 2 dialogues x 4, Writing 4, Speaking 2 (not scored).
     The bank is about 2x that size, so a new attempt uses questions not used before. */
  window.LEVEL_DATA.A2.exam = {
    vocab: [
      { t: 'mc', q: 'A person you work with is a ___.', o: ['colleague', 'passenger', 'guest', 'customer'], a: 0, why: W('A colleague is a person you work with.', 'colleague คือคนที่ทำงานร่วมกับเรา') },
      { t: 'mc', q: 'A secret word that opens your phone or account is a ___.', o: ['ticket', 'password', 'message', 'receipt'], a: 1, why: W('A password is a secret word you use to open something.', 'password คือคำลับที่ใช้เปิดสิ่งหนึ่งสิ่งใด') },
      { t: 'mc', q: 'A time you arrange to see a doctor is an ___.', o: ['appointment', 'interview', 'invitation', 'experience'], a: 0, why: W('An appointment is a time you arrange to see someone.', 'appointment คือเวลาที่นัดไว้เพื่อพบใครสักคน') },
      { t: 'mc', q: 'Which word means “making you feel excited”?', o: ['exciting', 'excited', 'bored', 'boring'], a: 0, why: W('-ing describes the thing: an exciting film.', '-ing ใช้บรรยายสิ่งของ: an exciting film') },
      { t: 'mc', q: 'Something that costs less than usual is a ___.', o: ['bargain', 'change', 'queue', 'delivery'], a: 0, why: W('A bargain costs less than usual.', 'bargain คือของที่ราคาถูกกว่าปกติ') },
      { t: 'mc', q: 'We put old paper and glass in a box so we can ___ it.', o: ['recycle', 'repair', 'decorate', 'celebrate'], a: 0, why: W('To recycle = to use old things again.', 'recycle = นำของเก่ากลับมาใช้ใหม่') },
      { t: 'mc', q: 'A sweet food that we bake for a birthday party is a ___.', o: ['starter', 'cake', 'plate', 'tip'], a: 1, why: W('A cake is a sweet food that we bake for a party.', 'cake คืออาหารหวานที่อบสำหรับงานเลี้ยง') },
      { t: 'mc', q: 'You feel ___ when something happens that you did not expect.', o: ['surprised', 'lazy', 'polite', 'healthy'], a: 0, why: W('Surprised = feeling something unexpected.', 'surprised = รู้สึกกับสิ่งที่ไม่คาดคิด') },
      { t: 'mc', q: 'Money you get every month for your work is a ___.', o: ['tip', 'salary', 'bill', 'discount'], a: 1, why: W('A salary is money paid for work every month.', 'salary คือเงินที่ได้รับทุกเดือนสำหรับการทำงาน') },
      { t: 'mc', q: 'A line of people who are waiting is a ___.', o: ['platform', 'queue', 'journey', 'flight'], a: 1, why: W('A queue is a line of people waiting.', 'queue คือแถวของคนที่กำลังรอ') },
      { t: 'mc', q: 'You take ___ when you are ill.', o: ['medicine', 'luggage', 'plastic', 'energy'], a: 0, why: W('We take medicine to feel better.', 'เรากิน medicine (ยา) เพื่อให้รู้สึกดีขึ้น') },
      { t: 'mc', q: 'A person who shares what they have is ___.', o: ['shy', 'lazy', 'generous', 'quiet'], a: 2, why: W('Generous = happy to give or share.', 'generous = ยินดีให้หรือแบ่งปัน') },
      { t: 'mc', q: 'The train is ___. It will arrive late.', o: ['delayed', 'crowded', 'fresh', 'serious'], a: 0, why: W('Delayed = later than planned.', 'delayed = ช้ากว่าที่วางแผนไว้') },
      { t: 'mc', q: 'Bright lights and noise in the sky at New Year are ___.', o: ['parades', 'costumes', 'fireworks', 'gifts'], a: 2, why: W('Fireworks are lights in the sky.', 'fireworks คือพลุที่ส่องสว่างบนท้องฟ้า') },
      { t: 'mc', q: 'I ___ with you. I have the same opinion.', o: ['agree', 'disagree', 'decide', 'promise'], a: 0, why: W('Agree = have the same opinion.', 'agree = มีความเห็นเหมือนกัน') },
      { t: 'mc', q: 'A paper that shows you paid is a ___.', o: ['receipt', 'ticket', 'invitation', 'menu'], a: 0, why: W('A receipt shows you paid.', 'receipt แสดงว่าเราจ่ายเงินแล้ว') },
      { t: 'mc', q: 'If your phone battery is empty, you need to ___ it.', o: ['charge', 'miss', 'apply', 'order'], a: 0, why: W('To charge = to put power into a battery.', 'charge = เติมไฟให้แบตเตอรี่') },
      { t: 'mc', q: 'A person who does not eat meat is ___.', o: ['vegetarian', 'healthy', 'hard-working', 'polite'], a: 0, why: W('A vegetarian does not eat meat.', 'vegetarian คือคนที่ไม่กินเนื้อสัตว์') },
      { t: 'mc', q: 'The air, water and land around us is the ___.', o: ['weather', 'environment', 'planet', 'forest'], a: 1, why: W('The environment = the air, water and land around us.', 'environment = อากาศ น้ำ และแผ่นดินรอบตัวเรา') },
      { t: 'mc', q: 'Another word for “very good to eat” is ___.', o: ['spicy', 'fresh', 'delicious', 'sore'], a: 2, why: W('Delicious = tasting very good.', 'delicious = มีรสชาติดีมาก') }
    ],
    grammar: [
      { t: 'mc', q: 'My brother is ___ than me.', o: ['tall', 'taller', 'tallest', 'more tall'], a: 1, why: W('Short adjective + -er + than: taller than.', 'คำสั้น + -er + than: taller than') },
      { t: 'mc', q: 'Her English is ___ than mine.', o: ['gooder', 'more good', 'better', 'best'], a: 2, why: W('Irregular: good → better.', 'ไม่ปกติ: good → better') },
      { t: 'mc', q: 'Yesterday we ___ to the beach.', o: ['go', 'goed', 'gone', 'went'], a: 3, why: W('Irregular past: go → went.', 'อดีตไม่ปกติ: go → went') },
      { t: 'mc', q: 'Did you ___ the film last night?', o: ['saw', 'see', 'seen', 'sees'], a: 1, why: W('After “did” we use the base verb: see.', 'หลัง “did” ใช้กริยาช่องเดิม: see') },
      { t: 'mc', q: 'I ___ for the bus when it started to rain.', o: ['wait', 'waited', 'was waiting', 'am waiting'], a: 2, why: W('Action in progress in the past: was + verb-ing.', 'การกระทำที่กำลังดำเนินอยู่ในอดีต: was + กริยา-ing') },
      { t: 'mc', q: 'You look ill. You ___ see a doctor.', o: ['should', 'shoulds', 'are', 'does'], a: 0, why: W('“Should” gives advice.', '“should” ใช้ให้คำแนะนำ') },
      { t: 'mc', q: 'It is optional. You ___ come tomorrow.', o: ['have to', 'don’t have to', 'should to', 'can to'], a: 1, why: W('“Don’t have to” = it is not necessary.', '“don’t have to” = ไม่จำเป็นต้องทำ') },
      { t: 'mc', q: 'Look at those clouds! It ___ rain.', o: ['is going to', 'goes to', 'will going to', 'going to'], a: 0, why: W('You can see the signs now: is going to.', 'เห็นสัญญาณอยู่ตอนนี้: is going to') },
      { t: 'mc', q: 'How ___ water do you drink every day?', o: ['many', 'much', 'few', 'a lot'], a: 1, why: W('Water is uncountable: how much.', 'น้ำนับไม่ได้: how much') },
      { t: 'mc', q: 'There are not ___ people here today.', o: ['much', 'many', 'any much', 'a little'], a: 1, why: W('People are countable: not many.', 'คนนับได้: not many') },
      { t: 'mc', q: 'I have never ___ to Japan.', o: ['be', 'was', 'been', 'being'], a: 2, why: W('Present perfect: have + been.', 'present perfect: have + been') },
      { t: 'mc', q: 'Have you ___ eaten sushi?', o: ['ever', 'never', 'yet', 'just'], a: 0, why: W('“Ever” is used in questions about experience.', '“ever” ใช้ในคำถามเรื่องประสบการณ์') },
      { t: 'mc', q: 'This is the ___ phone in the shop. It costs only 50 dollars.', o: ['cheaper', 'cheapest', 'most cheap', 'more cheap'], a: 1, why: W('Short adjective: the cheapest.', 'คำสั้น: the cheapest') },
      { t: 'mc', q: 'It was the ___ film I have ever seen.', o: ['good', 'better', 'best', 'most good'], a: 2, why: W('Irregular: good → the best.', 'ไม่ปกติ: good → the best') },
      { t: 'mc', q: 'Have you finished your homework ___?', o: ['yet', 'ever', 'just', 'never'], a: 0, why: W('“Yet” goes at the end of questions.', '“yet” อยู่ท้ายคำถาม') },
      { t: 'mc', q: 'It is cloudy. It ___ rain later.', o: ['might', 'mights', 'might to', 'is might'], a: 0, why: W('“Might” = possible. Then the base verb.', '“might” = เป็นไปได้ ตามด้วยกริยาช่องเดิม') },
      { t: 'mc', q: 'If it ___ tomorrow, we will stay at home.', o: ['will rain', 'rains', 'rained', 'raining'], a: 1, why: W('After “if” we use the present simple.', 'หลัง “if” ใช้ present simple') },
      { t: 'mc', q: 'The lesson was very ___. I almost fell asleep.', o: ['bored', 'boring', 'bore', 'boringly'], a: 1, why: W('The lesson causes the feeling: boring.', 'บทเรียนเป็นสิ่งที่ทำให้รู้สึก: boring') },
      { t: 'mc', q: 'I was ___ when I heard the news. I did not expect it.', o: ['surprise', 'surprising', 'surprised', 'surprisingly'], a: 2, why: W('I feel the feeling: surprised.', 'ฉันเป็นคนรู้สึก: surprised') },
      { t: 'mc', q: 'I was tired, ___ I went to bed early.', o: ['because', 'so', 'but', 'if'], a: 1, why: W('“So” gives the result.', '“so” บอกผลลัพธ์') }
    ],
    reading: [
      {
        title: 'A New Neighbour',
        text: 'Last month a new family moved into the flat next to mine. The father, Mr Evans, is very friendly. He always says hello, and he is more talkative than his wife. Mrs Evans is shy, but she is helpful. When I lost my keys, she gave me a cup of tea and waited with me for an hour. Their son, Jack, is eight. He is louder than my cat, and he is funnier than anybody in the building! Yesterday I went to their flat for dinner. We ate rice and fish, and I met their grandmother. She was kind and told me stories about her village. I think they are the nicest neighbours I have ever had. Next week I am going to invite them to my flat.',
        textTh: 'เดือนที่แล้วครอบครัวใหม่ย้ายเข้ามาในห้องข้างๆ ฉัน คุณพ่อ คุณอีแวนส์ เป็นมิตรมาก เขาทักทายเสมอ และพูดเก่งกว่าภรรยา คุณนายอีแวนส์ขี้อายแต่ช่วยเหลือดี ตอนที่ฉันทำกุญแจหาย เธอให้ชาฉันหนึ่งถ้วยและรออยู่เป็นเพื่อนฉันหนึ่งชั่วโมง แจ็คลูกชายอายุแปดขวบ เขาเสียงดังกว่าแมวของฉัน และตลกกว่าทุกคนในอาคาร! เมื่อวานฉันไปกินข้าวเย็นที่ห้องของพวกเขา เรากินข้าวกับปลา และฉันได้พบคุณยายของพวกเขา ท่านใจดีและเล่าเรื่องหมู่บ้านของท่านให้ฟัง ฉันคิดว่าพวกเขาเป็นเพื่อนบ้านที่ดีที่สุดที่ฉันเคยมี สัปดาห์หน้าฉันจะเชิญพวกเขามาที่ห้องของฉัน',
        gist: 'A new family moves in next door. The writer thinks they are the nicest neighbours ever and will invite them next week.',
        questions: [
          { t: 'mc', q: 'What is Mr Evans like?', o: ['Very friendly', 'Very shy', 'Very serious', 'Very lazy'], a: 0, why: W('“Mr Evans, is very friendly.”', '“Mr Evans, is very friendly.” (คุณอีแวนส์เป็นมิตรมาก)') },
          { t: 'mc', q: 'Who is shy?', o: ['Mr Evans', 'Mrs Evans', 'Jack', 'The grandmother'], a: 1, why: W('“Mrs Evans is shy, but she is helpful.”', '“Mrs Evans is shy, but she is helpful.” (คุณนายอีแวนส์ขี้อายแต่ช่วยเหลือดี)') },
          { t: 'mc', q: 'What did Mrs Evans do when the writer lost the keys?', o: ['She gave tea and waited with the writer.', 'She called the police.', 'She bought new keys.', 'She went home.'], a: 0, why: W('“…she gave me a cup of tea and waited with me for an hour.”', '“…she gave me a cup of tea and waited with me for an hour.” (ให้ชาและรออยู่เป็นเพื่อนหนึ่งชั่วโมง)') },
          { t: 'tf', q: 'Jack is quieter than the writer’s cat.', a: false, why: W('“He is louder than my cat.”', '“He is louder than my cat.” (เขาเสียงดังกว่าแมว)') }
        ]
      },
      {
        title: 'A Weekend in London',
        text: 'Last Saturday Sara took the train to London. While she was waiting at the station, she met an old friend, Dan. They talked for twenty minutes, and then the train arrived. In London, they visited a museum and ate lunch in a small café. It was raining when they left the café, so they bought two umbrellas. In the afternoon they saw a play at the theatre. Dan was bored at first, but he loved the ending. They took the train home at nine o’clock. Sara was very tired, but she was happy. “It was the best weekend of the year,” she wrote in her notebook. Next month she is going to visit Dan again.',
        textTh: 'วันเสาร์ที่แล้วซาร่านั่งรถไฟไปลอนดอน ระหว่างรอที่สถานี เธอพบดันเพื่อนเก่า พวกเขาคุยกันยี่สิบนาที แล้วรถไฟก็มาถึง ที่ลอนดอน พวกเขาไปพิพิธภัณฑ์และกินอาหารกลางวันในร้านกาแฟเล็กๆ ฝนกำลังตกตอนที่ออกจากร้าน พวกเขาจึงซื้อร่มสองคัน ช่วงบ่ายพวกเขาดูละครที่โรงละคร ตอนแรกดันเบื่อ แต่เขาชอบตอนจบ พวกเขานั่งรถไฟกลับบ้านตอนสามทุ่ม ซาร่าเหนื่อยมากแต่มีความสุข “เป็นสุดสัปดาห์ที่ดีที่สุดของปี” เธอเขียนลงสมุด เดือนหน้าเธอจะไปเยี่ยมดันอีก',
        gist: 'Sara meets an old friend at the station and they spend a weekend day in London together.',
        questions: [
          { t: 'mc', q: 'How did Sara travel to London?', o: ['By train', 'By bus', 'By car', 'By plane'], a: 0, why: W('“Sara took the train to London.”', '“Sara took the train to London.” (ซาร่านั่งรถไฟไปลอนดอน)') },
          { t: 'mc', q: 'Who did she meet at the station?', o: ['Her sister', 'An old friend', 'Her teacher', 'Nobody'], a: 1, why: W('“…she met an old friend, Dan.”', '“…she met an old friend, Dan.” (พบดันเพื่อนเก่า)') },
          { t: 'mc', q: 'What did they buy when it was raining?', o: ['Two umbrellas', 'Two coats', 'Two tickets', 'Two hats'], a: 0, why: W('“…they bought two umbrellas.”', '“…they bought two umbrellas.” (ซื้อร่มสองคัน)') },
          { t: 'tf', q: 'Dan loved the play from the start.', a: false, why: W('“Dan was bored at first, but he loved the ending.”', '“Dan was bored at first, but he loved the ending.” (ตอนแรกเบื่อ แต่ชอบตอนจบ)') }
        ]
      },
      {
        title: 'Health at Work',
        text: 'Many people work at a desk all day, and this is not good for their health. Here is some advice from Dr. Lee. You should stand up and walk for five minutes every hour. You should drink water instead of sugary drinks, and you shouldn’t eat lunch at your desk. If you have a headache, you should take a short rest. You don’t have to go to the gym every day, but you have to move your body. A short walk after work is enough. Dr. Lee also says that tired workers make more mistakes. If you sleep well, you will feel better and you will work better, too. These small changes are easy, and they will help you in the future.',
        textTh: 'หลายคนนั่งทำงานที่โต๊ะทั้งวัน ซึ่งไม่ดีต่อสุขภาพ นี่คือคำแนะนำจากหมอลี คุณควรลุกขึ้นเดินห้านาทีทุกชั่วโมง ควรดื่มน้ำแทนเครื่องดื่มหวาน และไม่ควรกินอาหารกลางวันที่โต๊ะทำงาน ถ้าคุณปวดหัว ควรพักสั้นๆ คุณไม่จำเป็นต้องไปยิมทุกวัน แต่คุณต้องขยับร่างกาย เดินสั้นๆ หลังเลิกงานก็พอ หมอลียังบอกว่าคนทำงานที่เหนื่อยจะทำผิดพลาดมากขึ้น ถ้าคุณนอนหลับดี คุณจะรู้สึกดีขึ้นและทำงานได้ดีขึ้นด้วย การเปลี่ยนแปลงเล็กๆ เหล่านี้ทำง่าย และจะช่วยคุณในอนาคต',
        gist: 'Dr. Lee gives easy advice for office workers: walk, drink water, take breaks and sleep well.',
        questions: [
          { t: 'mc', q: 'How often should you walk for five minutes?', o: ['Every hour', 'Every day', 'Every week', 'Every morning'], a: 0, why: W('“…walk for five minutes every hour.”', '“…walk for five minutes every hour.” (เดินห้านาทีทุกชั่วโมง)') },
          { t: 'mc', q: 'What shouldn’t you do at your desk?', o: ['Drink water', 'Eat lunch', 'Take a rest', 'Stand up'], a: 1, why: W('“…you shouldn’t eat lunch at your desk.”', '“…you shouldn’t eat lunch at your desk.” (ไม่ควรกินอาหารกลางวันที่โต๊ะ)') },
          { t: 'tf', q: 'You have to go to the gym every day.', a: false, why: W('“You don’t have to go to the gym every day.”', '“You don’t have to go to the gym every day.” (ไม่จำเป็นต้องไปยิมทุกวัน)') },
          { t: 'mc', q: 'What will happen if you sleep well?', o: ['You will feel and work better.', 'You will make more mistakes.', 'You will be hungry.', 'Nothing will change.'], a: 0, why: W('“If you sleep well, you will feel better and you will work better, too.”', '“If you sleep well, you will feel better and you will work better, too.” (ถ้านอนหลับดีจะรู้สึกและทำงานได้ดีขึ้น)') }
        ]
      },
      {
        title: 'Maya’s Birthday Plan',
        text: 'Maya is going to be sixteen next Saturday, and she is planning a party. She has already written the invitations, but she has not sent them yet. She is going to invite twenty guests. Her mother will make a big chocolate cake, and her father will decorate the garden with lights. Maya might wear a costume because the theme is “A Night in the Jungle”, but she is not sure yet. It might rain, so her father will put a big tent in the garden. If the weather is good, the guests will dance outside. Maya is excited, and she is a little worried too. “I hope everybody will come,” she says. “If they come, it will be the best birthday ever.”',
        textTh: 'มายาจะอายุสิบหกปีในวันเสาร์หน้า และเธอกำลังวางแผนจัดปาร์ตี้ เธอเขียนบัตรเชิญเสร็จแล้ว แต่ยังไม่ได้ส่ง เธอจะเชิญแขกยี่สิบคน แม่ของเธอจะทำเค้กช็อกโกแลตก้อนใหญ่ และพ่อจะตกแต่งสวนด้วยไฟประดับ มายาอาจจะแต่งชุดแฟนซีเพราะธีมคือ “คืนหนึ่งในป่า” แต่ยังไม่แน่ใจ ฝนอาจตก พ่อจึงจะตั้งเต็นท์ใหญ่ในสวน ถ้าอากาศดี แขกจะเต้นรำข้างนอก มายาตื่นเต้นและกังวลเล็กน้อยด้วย “ฉันหวังว่าทุกคนจะมา” เธอพูด “ถ้าพวกเขามา มันจะเป็นวันเกิดที่ดีที่สุดเลย”',
        gist: 'Maya is planning her sixteenth birthday party. Her parents will help, and the weather might be a problem.',
        questions: [
          { t: 'mc', q: 'How old will Maya be?', o: ['Fourteen', 'Fifteen', 'Sixteen', 'Eighteen'], a: 2, why: W('“Maya is going to be sixteen.”', '“Maya is going to be sixteen.” (มายาจะอายุสิบหก)') },
          { t: 'tf', q: 'Maya has already sent the invitations.', a: false, why: W('“…she has not sent them yet.”', '“…she has not sent them yet.” (เธอยังไม่ได้ส่ง)') },
          { t: 'mc', q: 'Who will make the cake?', o: ['Her father', 'Her mother', 'Her friends', 'A shop'], a: 1, why: W('“Her mother will make a big chocolate cake.”', '“Her mother will make a big chocolate cake.” (แม่จะทำเค้กช็อกโกแลต)') },
          { t: 'tf', q: 'Maya is sure she will wear a costume.', a: false, why: W('“Maya might wear a costume … she is not sure yet.”', '“Maya might wear a costume … she is not sure yet.” (อาจจะแต่ง แต่ยังไม่แน่ใจ)') }
        ]
      }
    ],
    listening: [
      {
        title: 'Shopping for a Gift',
        text: 'Anna: Excuse me, I’m looking for a gift for my sister.\nSeller: What about this scarf? It’s the most popular one this month.\nAnna: It’s beautiful, but it’s too expensive. How much is it?\nSeller: Eighty dollars. But there’s a discount today. If you buy it now, it will be sixty-four dollars.\nAnna: That’s better. I’ll take it. Can I have a receipt, please?',
        textTh: 'แอนนา: ขอโทษค่ะ ฉันกำลังหาของขวัญให้พี่/น้องสาว\nคนขาย: ผ้าพันคอผืนนี้เป็นอย่างไรคะ เป็นผืนที่ได้รับความนิยมที่สุดเดือนนี้\nแอนนา: สวยค่ะ แต่แพงเกินไป ราคาเท่าไหร่คะ\nคนขาย: แปดสิบดอลลาร์ค่ะ แต่วันนี้มีส่วนลด ถ้าซื้อตอนนี้จะเป็นหกสิบสี่ดอลลาร์\nแอนนา: ดีกว่าเยอะ เอาผืนนี้ค่ะ ขอใบเสร็จด้วยค่ะ',
        gist: 'Anna buys a popular scarf for her sister with a discount.',
        questions: [
          { t: 'mc', q: 'Who is the gift for?', o: ['Her mother', 'Her sister', 'Her friend', 'Her teacher'], a: 1, why: W('“…a gift for my sister.”', '“…a gift for my sister.” (ของขวัญให้พี่/น้องสาว)') },
          { t: 'mc', q: 'Why is Anna not sure at first?', o: ['It is too expensive.', 'It is too big.', 'It is old.', 'It is boring.'], a: 0, why: W('“It’s beautiful, but it’s too expensive.”', '“It’s beautiful, but it’s too expensive.” (สวยแต่แพงเกินไป)') },
          { t: 'mc', q: 'How much is the scarf with the discount?', o: ['Eighty dollars', 'Sixty-four dollars', 'Sixty dollars', 'Forty dollars'], a: 1, why: W('“…it will be sixty-four dollars.”', '“…it will be sixty-four dollars.” (จะเป็นหกสิบสี่ดอลลาร์)') },
          { t: 'mc', q: 'What does Anna ask for at the end?', o: ['A receipt', 'A bag', 'Some change', 'A discount card'], a: 0, why: W('“Can I have a receipt, please?”', '“Can I have a receipt, please?” (ขอใบเสร็จด้วย)') }
        ]
      },
      {
        title: 'A Busy Morning',
        text: 'Jack: Why were you late this morning, Mia?\nMia: I was waiting for the bus when I saw an accident. The street was closed, so I walked to school.\nJack: Oh no! Were you walking in the rain?\nMia: No, it wasn’t raining. But I was carrying a heavy bag. I arrived at nine fifteen.',
        textTh: 'แจ็ค: เมื่อเช้าทำไมเธอมาสายมีย์\nมีย์: ฉันกำลังรอรถบัสอยู่ตอนที่เห็นอุบัติเหตุ ถนนถูกปิด ฉันก็เลยเดินไปโรงเรียน\nแจ็ค: โอ้ ไม่นะ เธอเดินท่ามกลางฝนเหรอ\nมีย์: เปล่า ฝนไม่ตก แต่ฉันกำลังถือกระเป๋าหนัก ฉันมาถึงตอนเก้าโมงสิบห้านาที',
        gist: 'Mia was late because she saw an accident while waiting for the bus, so she walked to school.',
        questions: [
          { t: 'mc', q: 'What was Mia doing when she saw the accident?', o: ['Waiting for the bus', 'Walking to school', 'Eating breakfast', 'Reading a book'], a: 0, why: W('“I was waiting for the bus when I saw an accident.”', '“I was waiting for the bus when I saw an accident.” (กำลังรอรถบัสตอนเห็นอุบัติเหตุ)') },
          { t: 'mc', q: 'What did she do because the street was closed?', o: ['She walked to school.', 'She went home.', 'She took a taxi.', 'She called Jack.'], a: 0, why: W('“The street was closed, so I walked to school.”', '“The street was closed, so I walked to school.” (ถนนปิด เธอจึงเดินไปโรงเรียน)') },
          { t: 'tf', q: 'It was raining that morning.', a: false, why: W('“No, it wasn’t raining.”', '“No, it wasn’t raining.” (ฝนไม่ตก)') },
          { t: 'mc', q: 'What time did Mia arrive?', o: ['Nine', 'Nine fifteen', 'Nine thirty', 'Ten'], a: 1, why: W('“I arrived at nine fifteen.”', '“I arrived at nine fifteen.” (มาถึงเก้าโมงสิบห้านาที)') }
        ]
      },
      {
        title: 'Planning a Picnic',
        text: 'Tom: Are we going to have a picnic on Sunday?\nLisa: I think so. The forecast says it might rain, but it might be sunny too.\nTom: If it’s sunny, I’ll bring the sandwiches.\nLisa: And I’ll bring fruit and juice. If it rains, we will stay at my house and watch a film.\nTom: Good idea. I’ve just invited Ben, and he’s already said yes.',
        textTh: 'ทอม: เราจะไปปิกนิกวันอาทิตย์ไหม\nลิซ่า: ฉันว่าไป พยากรณ์บอกว่าฝนอาจตก แต่ก็อาจแดดออก\nทอม: ถ้าแดดออก ฉันจะเอาแซนด์วิชมา\nลิซ่า: ฉันจะเอาผลไม้กับน้ำผลไม้มา ถ้าฝนตก เราจะอยู่บ้านฉันแล้วดูหนัง\nทอม: ความคิดดี ฉันเพิ่งชวนเบน และเขาตอบตกลงแล้ว',
        gist: 'Tom and Lisa plan a picnic for Sunday. They also have a plan for rain.',
        questions: [
          { t: 'mc', q: 'When is the picnic?', o: ['On Saturday', 'On Sunday', 'On Monday', 'On Friday'], a: 1, why: W('“…a picnic on Sunday?”', '“…a picnic on Sunday?” (ปิกนิกวันอาทิตย์)') },
          { t: 'mc', q: 'What does the forecast say?', o: ['It might rain or be sunny.', 'It will definitely rain.', 'It will be hot.', 'It will snow.'], a: 0, why: W('“…it might rain, but it might be sunny too.”', '“…it might rain, but it might be sunny too.” (ฝนอาจตกหรือแดดอาจออก)') },
          { t: 'mc', q: 'What will Tom bring if it is sunny?', o: ['Sandwiches', 'Fruit', 'Juice', 'A film'], a: 0, why: W('“If it’s sunny, I’ll bring the sandwiches.”', '“If it’s sunny, I’ll bring the sandwiches.” (ถ้าแดดออกจะเอาแซนด์วิชมา)') },
          { t: 'mc', q: 'What will they do if it rains?', o: ['Stay at Lisa’s house and watch a film', 'Go to the cinema', 'Cancel everything', 'Go to the park'], a: 0, why: W('“If it rains, we will stay at my house and watch a film.”', '“If it rains, we will stay at my house and watch a film.” (ถ้าฝนตกจะอยู่บ้านลิซ่าและดูหนัง)') }
        ]
      },
      {
        title: 'A Phone Call about a Job',
        text: 'Kate: Hello, I’d like to ask about the café job.\nManager: Of course. Have you ever worked in a café?\nKate: No, I haven’t, but I have worked in a shop for two years. I’m hard-working and friendly.\nManager: Good. Can you come for an interview on Tuesday at ten?\nKate: Yes, I can. Thank you very much.',
        textTh: 'เคท: สวัสดีค่ะ ดิฉันอยากสอบถามเรื่องงานในร้านกาแฟค่ะ\nผู้จัดการ: ได้เลยครับ คุณเคยทำงานในร้านกาแฟไหมครับ\nเคท: ไม่เคยค่ะ แต่ดิฉันทำงานในร้านค้ามาสองปีแล้ว ดิฉันขยันและเป็นมิตรค่ะ\nผู้จัดการ: ดีครับ คุณมาสัมภาษณ์วันอังคารตอนสิบโมงได้ไหมครับ\nเคท: ได้ค่ะ ขอบคุณมากค่ะ',
        gist: 'Kate asks about a café job. She has not worked in a café, but she has worked in a shop. She will come for an interview.',
        questions: [
          { t: 'mc', q: 'What does Kate ask about?', o: ['A café job', 'A shop job', 'A hotel job', 'A school job'], a: 0, why: W('“I’d like to ask about the café job.”', '“I’d like to ask about the café job.” (อยากสอบถามเรื่องงานในร้านกาแฟ)') },
          { t: 'tf', q: 'Kate has worked in a café.', a: false, why: W('“No, I haven’t.”', '“No, I haven’t.” (ไม่เคยค่ะ)') },
          { t: 'mc', q: 'How long has Kate worked in a shop?', o: ['Six months', 'One year', 'Two years', 'Five years'], a: 2, why: W('“…for two years.”', '“…for two years.” (สองปี)') },
          { t: 'mc', q: 'When is the interview?', o: ['Tuesday at ten', 'Monday at ten', 'Tuesday at two', 'Friday at nine'], a: 0, why: W('“…on Tuesday at ten.”', '“…on Tuesday at ten.” (วันอังคารสิบโมง)') }
        ]
      }
    ],
    writing: [
      { k: 'fill', q: 'We ___ (eat) pizza last night.', a: ['ate'], why: W('Irregular: eat → ate.', 'ไม่ปกติ: eat → ate') },
      { k: 'fill', q: 'She was ___ (read) when I called.', a: ['reading'], why: W('was + verb-ing: reading.', 'was + กริยา-ing: reading') },
      { k: 'fill', q: 'You look ill. You ___ go to the doctor.', a: ['should'], why: W('“Should” gives advice.', '“should” ใช้ให้คำแนะนำ') },
      { k: 'fill', q: 'This is the ___ restaurant in town. (good)', a: ['best'], why: W('good → the best.', 'good → the best') },
      { k: 'order', s: 'Have you ever eaten sushi?', th: 'คุณเคยกินซูชิไหม', why: W('Question: Have + you + ever + past participle?', 'คำถาม: Have + you + ever + past participle?') },
      { k: 'order', s: 'If it rains, we will stay at home.', th: 'ถ้าฝนตก เราจะอยู่บ้าน', why: W('If + present simple, will + base verb.', 'If + present simple, will + กริยาช่องเดิม') },
      { k: 'translate', th: 'ฉันเพิ่งส่งข้อความ', a: ['I have just sent a message', 'I have just sent the message', "I've just sent a message", "I've just sent the message"], why: W('เพิ่ง = have just + past participle.', 'เพิ่ง = have just + past participle') },
      { k: 'translate', th: 'พี่ชายของฉันสูงกว่าฉัน', a: ['My brother is taller than me', 'My brother is taller than I am'], why: W('สูงกว่า = taller than.', 'สูงกว่า = taller than') }
    ],
    speaking: ['My brother is taller than me.', 'If it rains, I will stay at home.', 'Have you ever visited another country?', 'I went to the market yesterday.']
  };
})();
