/* English Path — Level A1 content (Phase 2a: Units 1–3)
   Standard A1 (CEFR) everyday English: greetings, numbers, family. Units 4–12 arrive in Phase 2b.
   Vocab word:  w = word, th = Thai meaning, en = short English meaning, e = emoji/text icon,
                ex = example sentence (must contain the word), exTh = Thai translation of the example
   brief[skill]: goal + key points shown before each lesson (en / th)
   Listening/Reading: text = what is read aloud / shown, textTh = Thai translation, gist = English summary
   Question bank (about 2x what one attempt uses; every attempt draws a fresh set):
     { t:'mc', q, o:[options], a:indexOfCorrect, why }  or  { t:'tf', q, a:true|false, why }
   why = reason shown in the answer key after the lesson (en / th) */
window.LEVEL_DATA = window.LEVEL_DATA || {};
(function () {
  const W = (en, th) => ({ en, th });
  const WRITE_STD = [
    W('A good sentence = Capital letter + subject + verb + the rest + full stop. Example: She is a teacher.', 'ประโยคที่ดี = ตัวพิมพ์ใหญ่ + ประธาน + กริยา + ส่วนที่เหลือ + จุด เช่น She is a teacher.'),
    W('“I” is always a capital letter.', 'คำว่า “I” เขียนเป็นตัวพิมพ์ใหญ่เสมอ')
  ];

  window.LEVEL_DATA.A1 = {
    units: [
      /* ================= Unit 1 ================= */
      {
        id: 'a1u1', title: 'Hello & Introductions', grammar: 'to be, I / you / he',
        brief: {
          vocab: {
            goal: W('Learn 12 words for greeting people and talking about yourself.', 'เรียนคำศัพท์ 12 คำสำหรับทักทายและพูดเกี่ยวกับตัวเอง'),
            points: [
              W('Greetings: “hello” when you meet someone, “goodbye” when you leave.', 'การทักทาย: “hello” ใช้ตอนพบกัน “goodbye” ใช้ตอนลาจาก'),
              W('Polite words: “please”, “thank you”, “sorry”. Use them every day.', 'คำสุภาพ: “please”, “thank you”, “sorry” ใช้ได้ทุกวัน'),
              W('“Nice to meet you” is what we say the first time we meet someone.', '“Nice to meet you” ใช้พูดเมื่อพบใครเป็นครั้งแรก')
            ]
          },
          listening: {
            goal: W('Understand a short conversation where two people introduce themselves.', 'เข้าใจบทสนทนาสั้นๆ ที่สองคนแนะนำตัวกัน'),
            points: [
              W('Listen for names, jobs and places.', 'ฟังหาชื่อ อาชีพ และสถานที่'),
              W('Short answers are common: “Yes, I am.” / “No, I am not.”', 'คำตอบสั้นๆ ที่พบบ่อย: “Yes, I am.” / “No, I am not.”')
            ]
          },
          reading: {
            goal: W('Read a short text about people at school (about 65 words).', 'อ่านบทความสั้นเกี่ยวกับคนในโรงเรียน (ประมาณ 65 คำ)'),
            points: [
              W('Text structure: (1) greeting and name, (2) details: country and job, (3) ending sentence.', 'โครงสร้างข้อความ: (1) ทักทายและบอกชื่อ (2) รายละเอียด: ประเทศและอาชีพ (3) ประโยคปิดท้าย'),
              W('Pronouns: he = a man, she = a woman, we = me and other people.', 'สรรพนาม: he = ผู้ชาย, she = ผู้หญิง, we = ฉันและคนอื่น')
            ]
          },
          writing: {
            goal: W('Write simple sentences with am / is / are.', 'เขียนประโยคง่ายๆ ด้วย am / is / are'),
            points: [
              W('I + am: I am a student.', 'I + am: I am a student. (ฉันเป็นนักเรียน)'),
              W('he / she / it + is: She is a teacher.', 'he / she / it + is: She is a teacher. (เธอเป็นครู)'),
              W('you / we / they + are: You are my friend.', 'you / we / they + are: You are my friend. (คุณเป็นเพื่อนของฉัน)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Introduce yourself out loud.', 'แนะนำตัวเองด้วยการพูด'),
            points: [
              W('Say your name slowly and clearly.', 'พูดชื่อของคุณช้าๆ และชัดเจน'),
              W('Stress the important words: MY NAME is Anna.', 'เน้นเสียงคำสำคัญ: MY NAME is Anna.')
            ]
          }
        },
        vocab: [
          { w: 'hello', th: 'สวัสดี', en: 'a word you say when you meet someone', e: '🙋', ex: 'Hello, my name is Anna.', exTh: 'สวัสดี ฉันชื่อแอนนา' },
          { w: 'goodbye', th: 'ลาก่อน', en: 'a word you say when you leave', e: '👋', ex: 'Goodbye, see you tomorrow.', exTh: 'ลาก่อน แล้วเจอกันพรุ่งนี้' },
          { w: 'name', th: 'ชื่อ', en: 'the word people call you', e: '🏷️', ex: 'My name is Tom.', exTh: 'ฉันชื่อทอม' },
          { w: 'student', th: 'นักเรียน', en: 'a person who studies at school', e: '🎒', ex: 'She is a student.', exTh: 'เธอเป็นนักเรียน' },
          { w: 'teacher', th: 'ครู', en: 'a person who teaches students', e: '👩‍🏫', ex: 'He is my teacher.', exTh: 'เขาเป็นครูของฉัน' },
          { w: 'friend', th: 'เพื่อน', en: 'a person you know and like', e: '🧑‍🤝‍🧑', ex: 'You are my friend.', exTh: 'คุณเป็นเพื่อนของฉัน' },
          { w: 'nice', th: 'ดี น่ารัก น่ายินดี', en: 'good or pleasant', e: '😊', ex: 'Nice to meet you.', exTh: 'ยินดีที่ได้รู้จัก' },
          { w: 'meet', th: 'พบ เจอ รู้จัก', en: 'to see and talk to someone', e: '🤝', ex: 'I want to meet your teacher.', exTh: 'ฉันอยากพบครูของคุณ' },
          { w: 'please', th: 'กรุณา ได้โปรด', en: 'a polite word when you ask for something', e: '🙏', ex: 'Sit down, please.', exTh: 'กรุณานั่งลง' },
          { w: 'thank you', th: 'ขอบคุณ', en: 'words you say when someone helps you', e: '💝', ex: 'Thank you very much.', exTh: 'ขอบคุณมาก' },
          { w: 'sorry', th: 'ขอโทษ เสียใจ', en: 'a word you say when you make a mistake', e: '😔', ex: 'Sorry, I am late.', exTh: 'ขอโทษ ฉันมาสาย' },
          { w: 'from', th: 'จาก มาจาก', en: 'showing the place where someone lives or was born', e: '🌍', ex: 'I am from Thailand.', exTh: 'ฉันมาจากประเทศไทย' }
        ],
        listening: {
          title: 'Meeting Tom',
          text: 'Anna: Hello! My name is Anna. What is your name?\nTom: Hi, Anna. My name is Tom. Nice to meet you.\nAnna: Nice to meet you, too. Are you a student?\nTom: Yes, I am. I am a student. Are you a student?\nAnna: No, I am not. I am a teacher.',
          textTh: 'แอนนา: สวัสดี ฉันชื่อแอนนา คุณชื่ออะไร\nทอม: สวัสดีแอนนา ฉันชื่อทอม ยินดีที่ได้รู้จัก\nแอนนา: ยินดีที่ได้รู้จักเช่นกัน คุณเป็นนักเรียนหรือเปล่า\nทอม: ใช่ ฉันเป็นนักเรียน แล้วคุณเป็นนักเรียนไหม\nแอนนา: ไม่ใช่ ฉันเป็นครู',
          gist: 'Anna and Tom meet for the first time. Tom is a student and Anna is a teacher.',
          questions: [
            { t: 'mc', q: "What is the girl's name?", o: ['Anna', 'Tom', 'Amy', 'Kate'], a: 0, why: W('The first speaker says “My name is Anna.” Tom is the other speaker.', 'ผู้พูดคนแรกพูดว่า “My name is Anna.” ส่วน Tom คือคนที่พูดอีกฝั่ง') },
            { t: 'tf', q: 'Tom is a student.', a: true, why: W('Tom says “Yes, I am. I am a student.”', 'ทอมพูดว่า “Yes, I am. I am a student.” (ใช่ ฉันเป็นนักเรียน)') },
            { t: 'tf', q: 'Anna is a student.', a: false, why: W('Anna says “No, I am not. I am a teacher.” She is a teacher, not a student.', 'แอนนาพูดว่า “No, I am not. I am a teacher.” เธอเป็นครู ไม่ใช่นักเรียน') },
            { t: 'mc', q: "What is Anna's job?", o: ['Student', 'Teacher', 'Doctor', 'Driver'], a: 1, why: W('Anna says “I am a teacher.”', 'แอนนาพูดว่า “I am a teacher.” (ฉันเป็นครู)') },
            { t: 'mc', q: 'How does Tom say hello?', o: ['Hi', 'Goodbye', 'Sorry', 'Please'], a: 0, why: W('Tom starts with “Hi, Anna.” “Hi” is a short way to say hello. “Goodbye” is for leaving.', 'ทอมเริ่มด้วย “Hi, Anna.” “Hi” คือคำทักทายแบบสั้น ส่วน “Goodbye” ใช้ตอนลาจาก') },
            { t: 'tf', q: 'Tom and Anna meet for the first time.', a: true, why: W('Tom says “Nice to meet you.” We say this when we meet someone for the first time.', 'ทอมพูดว่า “Nice to meet you.” เราพูดประโยคนี้เมื่อพบใครเป็นครั้งแรก') },
            { t: 'mc', q: 'What does Anna ask first?', o: ['What is your name?', 'Where are you from?', 'How old are you?', 'Are you a student?'], a: 0, why: W('Anna’s first question is “What is your name?” She asks “Are you a student?” later.', 'คำถามแรกของแอนนาคือ “What is your name?” ส่วน “Are you a student?” ถามทีหลัง') },
            { t: 'tf', q: 'Tom is a teacher.', a: false, why: W('Tom says he is a student. Anna is the teacher.', 'ทอมบอกว่าเขาเป็นนักเรียน แอนนาต่างหากที่เป็นครู') },
            { t: 'mc', q: 'What does Anna say after “Nice to meet you”?', o: ['Nice to meet you, too.', 'Goodbye.', 'Sorry.', 'Please sit down.'], a: 0, why: W('Anna answers “Nice to meet you, too.” “Too” means “also”.', 'แอนนาตอบว่า “Nice to meet you, too.” คำว่า “too” แปลว่า “เช่นกัน”') },
            { t: 'mc', q: 'How many people are talking?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('Two people talk: Anna and Tom.', 'มีคนคุยกันสองคน คือแอนนาและทอม') }
          ],
          dictation: ['My name is Anna.', 'Nice to meet you.', 'I am a student.', 'Hello, I am Tom.']
        },
        reading: {
          title: 'My School Friends',
          text: 'Hello! My name is Mia. I am from Thailand. I am a student. My teacher is Mr. Brown. He is from England. He is very nice. My friend is Lin. She is a student, too. She is from China. We are in the same class. We are friends. We like our school very much. We say hello in the morning and goodbye in the afternoon.',
          textTh: 'สวัสดี ฉันชื่อเมีย ฉันมาจากประเทศไทย ฉันเป็นนักเรียน ครูของฉันคือคุณบราวน์ เขามาจากประเทศอังกฤษ เขาใจดีมาก เพื่อนของฉันชื่อลิน เธอเป็นนักเรียนเหมือนกัน เธอมาจากประเทศจีน เราอยู่ห้องเรียนเดียวกัน เราเป็นเพื่อนกัน เราชอบโรงเรียนของเรามาก เราพูดสวัสดีตอนเช้าและลาก่อนตอนบ่าย',
          gist: 'Mia is a student from Thailand. Her teacher Mr. Brown is from England, and her friend Lin is from China.',
          tip: W('Use am / is / are with a name, a job or a place: I am, you are, he / she is. Example: I am a student. She is a teacher.', 'ใช้ am / is / are กับชื่อ อาชีพ หรือสถานที่: I am, you are, he / she is เช่น I am a student. (ฉันเป็นนักเรียน) She is a teacher. (เธอเป็นครู)'),
          questions: [
            { t: 'mc', q: 'Where is Mia from?', o: ['Thailand', 'England', 'China', 'Japan'], a: 0, why: W('The text says “I am from Thailand.” England is Mr. Brown’s country and China is Lin’s.', 'ข้อความบอกว่า “I am from Thailand.” อังกฤษคือประเทศของคุณบราวน์ และจีนคือประเทศของลิน') },
            { t: 'tf', q: 'Mr. Brown is a student.', a: false, why: W('“My teacher is Mr. Brown.” He is the teacher.', 'ข้อความบอกว่า “My teacher is Mr. Brown.” เขาเป็นครู') },
            { t: 'mc', q: 'Where is Lin from?', o: ['Thailand', 'England', 'China', 'America'], a: 2, why: W('“She is from China.” “She” means Lin.', '“She is from China.” คำว่า “She” หมายถึงลิน') },
            { t: 'tf', q: 'Mia and Lin are friends.', a: true, why: W('The text says “We are friends.”', 'ข้อความบอกว่า “We are friends.” (เราเป็นเพื่อนกัน)') },
            { t: 'mc', q: 'Who is very nice?', o: ['Mr. Brown', 'Lin', 'Mia', 'The class'], a: 0, why: W('“He is very nice.” “He” means Mr. Brown (Lin is “she”).', '“He is very nice.” “He” หมายถึงคุณบราวน์ (ลินคือ “she”)') },
            { t: 'mc', q: "What is Mia's job?", o: ['Student', 'Teacher', 'Driver', 'Nurse'], a: 0, why: W('“I am a student.”', '“I am a student.” (ฉันเป็นนักเรียน)') },
            { t: 'tf', q: 'Mr. Brown is from Thailand.', a: false, why: W('“He is from England.” Mia is the one from Thailand.', '“He is from England.” คนที่มาจากไทยคือเมีย') },
            { t: 'mc', q: 'When do they say hello?', o: ['In the morning', 'In the afternoon', 'At night', 'On Sunday'], a: 0, why: W('“We say hello in the morning and goodbye in the afternoon.”', '“We say hello in the morning and goodbye in the afternoon.” (พูดสวัสดีตอนเช้า ลาก่อนตอนบ่าย)') },
            { t: 'tf', q: 'Lin is a teacher.', a: false, why: W('“She is a student, too.” “Too” means “also”.', '“She is a student, too.” คำว่า “too” แปลว่า “เหมือนกัน”') },
            { t: 'mc', q: 'In the text, “we” means …', o: ['Mia and Lin', 'Mr. Brown', 'Only Mia', 'The teacher'], a: 0, why: W('“We” = me and other people. Here: “We are in the same class. We are friends.” = Mia and Lin.', '“We” = ฉันและคนอื่น ในที่นี้ “We are in the same class. We are friends.” หมายถึงเมียและลิน') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ a student.', a: ['am'], why: W('With “I” we use “am”: I am.', 'ประธานคือ “I” ใช้ “am”: I am') },
            { q: 'She ___ my friend.', a: ['is'], why: W('With he / she / it we use “is”.', 'ประธาน he / she / it ใช้ “is”') },
            { q: 'You ___ my teacher.', a: ['are'], why: W('With “you” we use “are”.', 'ประธาน “you” ใช้ “are”') },
            { q: 'He ___ from England.', a: ['is'], why: W('“He” goes with “is”.', '“He” ใช้คู่กับ “is”') },
            { q: 'We ___ friends.', a: ['are'], why: W('With we / they we use “are”.', 'ประธาน we / they ใช้ “are”') },
            { q: 'Nice to ___ you.', a: ['meet'], why: W('“Nice to meet you” is a fixed phrase.', '“Nice to meet you” เป็นประโยคที่ใช้เป็นสำนวนตายตัว') },
            { q: 'Thank ___ very much.', a: ['you'], why: W('“Thank you” = ขอบคุณ. The phrase is “thank you”.', 'ขอบคุณ = “thank you” ต้องมีคำว่า “you”') },
            { q: 'Hello, my ___ is Anna.', a: ['name'], why: W('“My name is …” tells people your name.', '“My name is …” ใช้บอกชื่อของเรา') }
          ],
          orders: [
            { s: 'My name is Tom.', th: 'ฉันชื่อทอม', why: W('Pattern: My name is + name.', 'รูปแบบ: My name is + ชื่อ') },
            { s: 'She is from China.', th: 'เธอมาจากประเทศจีน', why: W('Subject + is + from + country.', 'ประธาน + is + from + ประเทศ') },
            { s: 'Nice to meet you.', th: 'ยินดีที่ได้รู้จัก', why: W('Fixed phrase: Nice + to + meet + you.', 'สำนวนตายตัว: Nice + to + meet + you') },
            { s: 'I am a teacher.', th: 'ฉันเป็นครู', why: W('Subject + am + a + job.', 'ประธาน + am + a + อาชีพ') }
          ],
          translate: [
            { th: 'ฉันเป็นนักเรียน', a: ['I am a student', "I'm a student"], why: W('ฉัน = I, เป็น = am, นักเรียน = a student. Use “a” before one job.', 'ฉัน = I, เป็น = am, นักเรียน = a student ใช้ “a” นำหน้าอาชีพที่เป็นหนึ่งคน') },
            { th: 'เขาเป็นครู', a: ['He is a teacher', "He's a teacher"], why: W('เขา (man) = He, so use “is”: He is a teacher.', 'เขา (ผู้ชาย) = He จึงใช้ “is”: He is a teacher') },
            { th: 'คุณเป็นนักเรียน', a: ['You are a student', "You're a student"], why: W('คุณ = you, and “you” goes with “are”.', 'คุณ = you และ “you” ใช้กับ “are”') },
            { th: 'ฉันมาจากประเทศไทย', a: ['I am from Thailand', "I'm from Thailand"], why: W('มาจาก = from. With “I” use “am”: I am from Thailand.', 'มาจาก = from ประธาน “I” ใช้ “am”: I am from Thailand') }
          ],
          free: {
            prompt: W('Write 2–3 sentences to introduce yourself. Say your name and where you are from.', 'เขียน 2–3 ประโยคแนะนำตัวเอง บอกชื่อและบอกว่าคุณมาจากที่ไหน'),
            sample: 'Hello! My name is Mali. I am from Thailand. I am a student.',
            checklist: [
              W('I wrote my name.', 'ฉันเขียนชื่อของฉัน'),
              W('I wrote where I am from.', 'ฉันเขียนว่าฉันมาจากที่ไหน'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['Hello, my name is Anna.', 'Nice to meet you.', 'I am a student.', 'I am from Thailand.', 'Thank you, goodbye!'],
          question: { q: 'What is your name?', sample: 'My name is Mali.' }
        }
      },

      /* ================= Unit 2 ================= */
      {
        id: 'a1u2', title: 'Numbers, Age & Phone', grammar: 'numbers 1–100',
        brief: {
          vocab: {
            goal: W('Learn numbers, and words for age and phone numbers.', 'เรียนตัวเลข และคำศัพท์เกี่ยวกับอายุและเบอร์โทร'),
            points: [
              W('0–10: zero, one, two, three, four, five, six, seven, eight, nine, ten.', 'ตัวเลข 0–10: zero, one, two, three, four, five, six, seven, eight, nine, ten'),
              W('11–19: eleven, twelve, thirteen … nineteen (13–19 end in -teen).', '11–19: eleven, twelve, thirteen … nineteen (13–19 ลงท้าย -teen)'),
              W('Tens: twenty, thirty, forty, fifty … ninety, one hundred. For 21–99 say tens + ones: twenty-one, thirty-five.', 'เลขสิบๆ: twenty, thirty, forty, fifty … ninety, one hundred ส่วน 21–99 พูดหลักสิบ + หลักหน่วย เช่น twenty-one, thirty-five'),
              W('Say a phone number one digit at a time: 081 = zero eight one.', 'พูดเบอร์โทรทีละหลัก: 081 = zero eight one')
            ]
          },
          listening: {
            goal: W('Understand numbers, ages and a phone number in a phone call.', 'เข้าใจตัวเลข อายุ และเบอร์โทรในการคุยโทรศัพท์'),
            points: [
              W('Numbers are key information. Listen for them.', 'ตัวเลขคือข้อมูลสำคัญ ให้ตั้งใจฟัง'),
              W('Thirteen vs thirty: -teen is stressed at the end (thir-TEEN), -ty at the start (THIR-ty).', 'thirteen กับ thirty: -teen เน้นท้ายคำ (thir-TEEN) ส่วน -ty เน้นต้นคำ (THIR-ty)')
            ]
          },
          reading: {
            goal: W('Read a short profile with numbers (about 63 words).', 'อ่านข้อมูลแนะนำตัวสั้นๆ ที่มีตัวเลข (ประมาณ 63 คำ)'),
            points: [
              W('Text structure: who → age → phone number → class → ending sentence.', 'โครงสร้าง: ใคร → อายุ → เบอร์โทร → ชั้นเรียน → ประโยคปิดท้าย'),
              W('Numbers can be words (ten) or digits (10). Match them.', 'ตัวเลขเขียนได้ทั้งเป็นคำ (ten) และตัวเลข (10) ให้จับคู่ให้ถูก')
            ]
          },
          writing: {
            goal: W('Write about age and numbers, and do simple sums in words.', 'เขียนเรื่องอายุและตัวเลข และบวกเลขง่ายๆ เป็นคำ'),
            points: [
              W('Ask age: How old are you? Answer: I am ten (years old).', 'ถามอายุ: How old are you? ตอบ: I am ten (years old).'),
              W('Write numbers as words in sentences. Use a hyphen for 21–99: twenty-five.', 'เขียนตัวเลขเป็นคำในประโยค และใช้ขีดกลางกับ 21–99 เช่น twenty-five'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Say numbers, and ask and answer about age.', 'พูดตัวเลข และถาม-ตอบเรื่องอายุ'),
            points: [
              W('Practise the pairs: 13 / 30, 14 / 40, 15 / 50.', 'ฝึกคู่เสียงที่คล้ายกัน: 13 / 30, 14 / 40, 15 / 50'),
              W('Say phone numbers digit by digit.', 'พูดเบอร์โทรทีละหลัก')
            ]
          }
        },
        vocab: [
          { w: 'zero', th: 'ศูนย์', en: 'the number 0', e: '0️⃣', ex: 'My phone number has a zero.', exTh: 'เบอร์โทรของฉันมีเลขศูนย์' },
          { w: 'five', th: 'ห้า', en: 'the number 5', e: '5️⃣', ex: 'Five students are here.', exTh: 'นักเรียนห้าคนอยู่ที่นี่' },
          { w: 'ten', th: 'สิบ', en: 'the number 10', e: '🔟', ex: 'She is ten years old.', exTh: 'เธออายุสิบปี' },
          { w: 'twenty', th: 'ยี่สิบ', en: 'the number 20', e: '20', ex: 'I am twenty years old.', exTh: 'ฉันอายุยี่สิบปี' },
          { w: 'thirty', th: 'สามสิบ', en: 'the number 30', e: '30', ex: 'He is thirty years old.', exTh: 'เขาอายุสามสิบปี' },
          { w: 'fifty', th: 'ห้าสิบ', en: 'the number 50', e: '50', ex: 'This book is fifty dollars.', exTh: 'หนังสือเล่มนี้ห้าสิบดอลลาร์' },
          { w: 'hundred', th: 'ร้อย', en: 'the number 100', e: '100', ex: 'One hundred people are here.', exTh: 'มีคนหนึ่งร้อยคนอยู่ที่นี่' },
          { w: 'number', th: 'ตัวเลข หมายเลข', en: 'a sign like 1, 2 or 3', e: '🔢', ex: 'Seven is my lucky number.', exTh: 'เจ็ดคือเลขนำโชคของฉัน' },
          { w: 'phone', th: 'โทรศัพท์', en: 'a device you use to call people', e: '📱', ex: 'My phone is new.', exTh: 'โทรศัพท์ของฉันใหม่' },
          { w: 'old', th: 'แก่ เก่า (ใช้ถามอายุ)', en: 'not young or not new; also used to ask age', e: '🧓', ex: 'How old are you?', exTh: 'คุณอายุเท่าไร' },
          { w: 'age', th: 'อายุ', en: 'how many years you have lived', e: '🎂', ex: 'My age is twelve.', exTh: 'อายุของฉันคือสิบสอง' },
          { w: 'year', th: 'ปี', en: 'twelve months', e: '🎆', ex: 'Happy New Year!', exTh: 'สวัสดีปีใหม่!' }
        ],
        listening: {
          title: 'A Phone Call',
          text: 'Amy: Hello, this is Amy.\nBen: Hi, Amy. What is your phone number?\nAmy: It is zero eight one, two three four, five six seven eight.\nBen: Thank you. How old are you?\nAmy: I am twenty years old. How old are you, Ben?\nBen: I am thirty. Goodbye!',
          textTh: 'เอมี: สวัสดี เอมีพูดค่ะ\nเบน: สวัสดีเอมี เบอร์โทรของคุณคืออะไร\nเอมี: ศูนย์แปดหนึ่ง สองสามสี่ ห้าหกเจ็ดแปด\nเบน: ขอบคุณ คุณอายุเท่าไร\nเอมี: ฉันอายุยี่สิบปี แล้วคุณอายุเท่าไรเบน\nเบน: ฉันอายุสามสิบ ลาก่อน',
          gist: 'Amy and Ben talk on the phone. Amy gives her phone number. Amy is twenty and Ben is thirty.',
          questions: [
            { t: 'mc', q: 'How old is Amy?', o: ['Ten', 'Twenty', 'Thirty', 'Fifty'], a: 1, why: W('Amy says “I am twenty years old.”', 'เอมีพูดว่า “I am twenty years old.” (ฉันอายุยี่สิบปี)') },
            { t: 'mc', q: 'How old is Ben?', o: ['Ten', 'Twenty', 'Thirty', 'Fifty'], a: 2, why: W('Ben says “I am thirty.”', 'เบนพูดว่า “I am thirty.” (ฉันอายุสามสิบ)') },
            { t: 'tf', q: "Amy's phone number starts with zero.", a: true, why: W('She says “zero eight one …”. The first number is zero.', 'เธอพูดว่า “zero eight one …” ตัวแรกคือ zero') },
            { t: 'tf', q: 'Ben is ten years old.', a: false, why: W('Ben says he is thirty, not ten.', 'เบนบอกว่าเขาอายุสามสิบ ไม่ใช่สิบ') },
            { t: 'mc', q: 'What does Ben ask first?', o: ['What is your name?', 'What is your phone number?', 'Where are you from?', 'How old are you?'], a: 1, why: W('Ben’s first question is “What is your phone number?” He asks about age after “Thank you.”', 'คำถามแรกของเบนคือ “What is your phone number?” เขาถามอายุหลังพูดว่า “Thank you.”') },
            { t: 'tf', q: 'Amy and Ben talk on the phone.', a: true, why: W('Amy says “Hello, this is Amy.” We say “this is …” on the phone.', 'เอมีพูดว่า “Hello, this is Amy.” เราใช้ “this is …” เวลาคุยโทรศัพท์') },
            { t: 'mc', q: 'How does Ben end the call?', o: ['Goodbye!', 'Hello!', 'Sorry!', 'Please!'], a: 0, why: W('His last word is “Goodbye!”', 'คำสุดท้ายของเขาคือ “Goodbye!”') },
            { t: 'tf', q: 'Ben asks Amy her age.', a: true, why: W('Ben says “How old are you?”', 'เบนถามว่า “How old are you?” (คุณอายุเท่าไร)') },
            { t: 'mc', q: 'Who is thirty years old?', o: ['Amy', 'Ben', 'Both of them', 'Nobody'], a: 1, why: W('Ben says “I am thirty.” Amy is twenty.', 'เบนพูดว่า “I am thirty.” ส่วนเอมีอายุยี่สิบ') },
            { t: 'mc', q: 'How many numbers are in “five six seven eight”?', o: ['Two', 'Three', 'Four', 'Five'], a: 2, why: W('Five, six, seven, eight = four numbers.', 'five, six, seven, eight = สี่ตัวเลข') }
          ],
          dictation: ['I am twenty years old.', 'What is your phone number?', 'How old are you?', 'I am thirty.']
        },
        reading: {
          title: 'My Friend Tom',
          text: "This is my friend Tom. He is ten years old. His phone number is zero eight nine, one two three, four five six seven. His phone is new. He is in class five. There are thirty students in his class. Numbers are easy for Tom. He knows the numbers from one to one hundred! His teacher is happy. Tom is a good student.",
          textTh: 'นี่คือทอม เพื่อนของฉัน เขาอายุสิบปี เบอร์โทรของเขาคือ ศูนย์แปดเก้า หนึ่งสองสาม สี่ห้าหกเจ็ด โทรศัพท์ของเขาใหม่ เขาอยู่ชั้นห้า มีนักเรียนสามสิบคนในห้องของเขา ตัวเลขเป็นเรื่องง่ายสำหรับทอม เขารู้จักตัวเลขตั้งแต่หนึ่งถึงหนึ่งร้อย ครูของเขามีความสุข ทอมเป็นนักเรียนที่ดี',
          gist: 'Tom is ten. His phone is new and he is in a class of thirty students. He knows numbers up to one hundred.',
          tip: W('Numbers 13–19 end in -teen (thirteen, fourteen). Tens end in -ty (twenty, thirty). Ask age with “How old are you?” and answer “I am ten (years old).”', 'เลข 13–19 ลงท้ายด้วย -teen (thirteen, fourteen) เลขสิบๆ ลงท้ายด้วย -ty (twenty, thirty) ถามอายุว่า “How old are you?” ตอบว่า “I am ten (years old).”'),
          questions: [
            { t: 'mc', q: 'How old is Tom?', o: ['Ten', 'Twelve', 'Twenty', 'Thirty'], a: 0, why: W('“He is ten years old.”', '“He is ten years old.” (เขาอายุสิบปี)') },
            { t: 'tf', q: "Tom's phone is old.", a: false, why: W('“His phone is new.” “New” is the opposite of “old”.', '“His phone is new.” “new” ตรงข้ามกับ “old”') },
            { t: 'mc', q: 'What class is Tom in?', o: ['Class one', 'Class five', 'Class ten', 'Class thirty'], a: 1, why: W('“He is in class five.”', '“He is in class five.” (เขาอยู่ชั้นห้า)') },
            { t: 'mc', q: 'How many students are in his class?', o: ['Five', 'Ten', 'Thirty', 'One hundred'], a: 2, why: W('“There are thirty students in his class.”', '“There are thirty students in his class.” (มีนักเรียนสามสิบคน)') },
            { t: 'tf', q: 'Numbers are easy for Tom.', a: true, why: W('The text says “Numbers are easy for Tom.”', 'ข้อความบอกว่า “Numbers are easy for Tom.”') },
            { t: 'mc', q: 'What does Tom know?', o: ['Numbers from one to one hundred', 'Only the numbers one to ten', 'Phone numbers only', 'Twenty names'], a: 0, why: W('“He knows the numbers from one to one hundred!”', '“He knows the numbers from one to one hundred!” (เขารู้จักตัวเลขหนึ่งถึงหนึ่งร้อย)') },
            { t: 'tf', q: "Tom's teacher is happy.", a: true, why: W('“His teacher is happy.”', '“His teacher is happy.” (ครูของเขามีความสุข)') },
            { t: 'mc', q: "What is Tom's phone number?", o: ['0891234567', '0981234567', '0891324567', '0891234765'], a: 0, why: W('Read the numbers in order: 0-8-9, 1-2-3, 4-5-6-7.', 'อ่านตามลำดับ: 0-8-9, 1-2-3, 4-5-6-7') },
            { t: 'tf', q: 'Tom is twenty years old.', a: false, why: W('“He is ten years old.” Ten is 10, twenty is 20.', '“He is ten years old.” ten คือ 10 ส่วน twenty คือ 20') },
            { t: 'mc', q: 'In “His phone is new”, “new” means …', o: ['not old', 'very big', 'not good', 'very small'], a: 0, why: W('“New” is the opposite of “old”: a phone that is not old.', '“new” ตรงข้ามกับ “old” คือโทรศัพท์ที่ไม่เก่า') }
          ]
        },
        writing: {
          fills: [
            { q: 'How ___ are you?', a: ['old'], why: W('We ask age with “How old are you?”', 'เราถามอายุด้วย “How old are you?”') },
            { q: 'I am twelve ___ old.', a: ['years'], why: W('We say “years old” after the number.', 'เราพูด “years old” ต่อท้ายตัวเลข') },
            { q: 'What is your phone ___?', a: ['number'], why: W('“Phone number” = เบอร์โทรศัพท์.', '“phone number” = เบอร์โทรศัพท์') },
            { q: 'Ten and ten is ___.', a: ['twenty'], why: W('10 + 10 = 20 → twenty.', '10 + 10 = 20 → twenty') },
            { q: 'Five and five is ___.', a: ['ten'], why: W('5 + 5 = 10 → ten.', '5 + 5 = 10 → ten') },
            { q: 'Twenty and ten is ___.', a: ['thirty'], why: W('20 + 10 = 30 → thirty.', '20 + 10 = 30 → thirty') },
            { q: 'Fifty and fifty is one ___.', a: ['hundred'], why: W('50 + 50 = 100 → one hundred.', '50 + 50 = 100 → one hundred') },
            { q: 'My phone is new. It is not ___.', a: ['old'], why: W('“Old” is the opposite of “new”.', '“old” ตรงข้ามกับ “new”') }
          ],
          orders: [
            { s: 'How old are you?', th: 'คุณอายุเท่าไร', why: W('Question pattern: How + old + are + you?', 'รูปแบบคำถาม: How + old + are + you?') },
            { s: 'I am twenty years old.', th: 'ฉันอายุยี่สิบปี', why: W('I + am + number + years old.', 'I + am + ตัวเลข + years old') },
            { s: 'What is your phone number?', th: 'เบอร์โทรของคุณคืออะไร', why: W('Question: What + is + your phone number?', 'คำถาม: What + is + your phone number?') },
            { s: 'He is thirty years old.', th: 'เขาอายุสามสิบปี', why: W('He + is + number + years old.', 'He + is + ตัวเลข + years old') }
          ],
          translate: [
            { th: 'ฉันอายุสิบปี', a: ['I am ten years old', "I'm ten years old", 'I am ten'], why: W('ฉันอายุ … ปี = I am … years old. สิบ = ten.', 'ฉันอายุ … ปี = I am … years old สิบ = ten') },
            { th: 'เขาอายุสามสิบปี', a: ['He is thirty years old', "He's thirty years old", 'He is thirty'], why: W('เขา = He (use “is”). สามสิบ = thirty.', 'เขา = He (ใช้ “is”) สามสิบ = thirty') },
            { th: 'โทรศัพท์ของฉันใหม่', a: ['My phone is new'], why: W('ของฉัน = my, โทรศัพท์ = phone, ใหม่ = new.', 'ของฉัน = my, โทรศัพท์ = phone, ใหม่ = new') },
            { th: 'คุณอายุเท่าไร', a: ['How old are you'], why: W('To ask age we say “How old are you?”', 'การถามอายุใช้ “How old are you?”') }
          ],
          free: {
            prompt: W('Write about yourself: your age and a phone number (you can make one up).', 'เขียนเกี่ยวกับตัวคุณ: อายุและเบอร์โทร (จะแต่งเบอร์ขึ้นมาก็ได้)'),
            sample: 'I am twelve years old. My phone number is zero eight one, two three four, five six seven eight.',
            checklist: [
              W('I wrote my age.', 'ฉันเขียนอายุของฉัน'),
              W('I wrote a phone number.', 'ฉันเขียนเบอร์โทร'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['How old are you?', 'I am ten years old.', 'My phone number is zero eight one.', 'Twenty, thirty, fifty, one hundred.', 'Thank you very much.'],
          question: { q: 'How old are you?', sample: 'I am twelve years old.' }
        }
      },

      /* ================= Unit 3 ================= */
      {
        id: 'a1u3', title: 'My Family', grammar: 'have / has, my / your',
        brief: {
          vocab: {
            goal: W('Learn 12 words for family members.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับสมาชิกในครอบครัว'),
            points: [
              W('Parents = mother + father. Brothers and sisters are called siblings.', 'parents = แม่ + พ่อ ส่วนพี่น้องเรียกรวมว่า siblings'),
              W('Thai separates older and younger (พี่ / น้อง). English only says brother or sister.', 'ภาษาไทยแยก พี่ / น้อง แต่ภาษาอังกฤษใช้ brother หรือ sister เท่านั้น'),
              W('Grandmother and grandfather are the parents of your mother or father.', 'grandmother และ grandfather คือพ่อแม่ของพ่อหรือแม่ของเรา (ย่า ยาย ปู่ ตา)')
            ]
          },
          listening: {
            goal: W('Understand someone describing a family photo.', 'เข้าใจคนที่กำลังอธิบายรูปครอบครัว'),
            points: [
              W('Listen for who (mother, father) and how many (one brother, two sisters).', 'ฟังหาว่าเป็นใคร (mother, father) และมีกี่คน (one brother, two sisters)'),
              W('“This is my …” introduces a person.', '“This is my …” ใช้แนะนำบุคคล')
            ]
          },
          reading: {
            goal: W('Read a short text about a family (about 66 words).', 'อ่านบทความสั้นเกี่ยวกับครอบครัว (ประมาณ 66 คำ)'),
            points: [
              W('Text structure: (1) name, (2) main idea “I have a big family”, (3) details about each person, (4) ending “I love my family”.', 'โครงสร้าง: (1) ชื่อ (2) ใจความสำคัญ “I have a big family” (3) รายละเอียดของแต่ละคน (4) ประโยคปิด “I love my family”'),
              W('The main idea is usually in the first or last sentence. Details support it.', 'ใจความสำคัญมักอยู่ประโยคแรกหรือประโยคสุดท้าย ส่วนรายละเอียดอธิบายเพิ่ม')
            ]
          },
          writing: {
            goal: W('Write about your family with have / has and my / your.', 'เขียนเรื่องครอบครัวโดยใช้ have / has และ my / your'),
            points: [
              W('I / you / we / they + have: I have a sister.', 'I / you / we / they + have: I have a sister. (ฉันมีพี่สาว)'),
              W('he / she / it + has: She has a brother.', 'he / she / it + has: She has a brother. (เธอมีพี่ชาย)'),
              W('my = belongs to me, your = belongs to you: my mother, your father.', 'my = ของฉัน, your = ของคุณ: my mother (แม่ของฉัน), your father (พ่อของคุณ)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about your family.', 'พูดเรื่องครอบครัวของคุณ'),
            points: [
              W('Use short sentences: I have one brother.', 'ใช้ประโยคสั้นๆ: I have one brother.'),
              W('Say “have” and “has” clearly. They are different.', 'ออกเสียง “have” และ “has” ให้ชัด เพราะใช้ต่างกัน')
            ]
          }
        },
        vocab: [
          { w: 'family', th: 'ครอบครัว', en: 'the people in your home, like parents and children', e: '👪', ex: 'I love my family.', exTh: 'ฉันรักครอบครัวของฉัน' },
          { w: 'mother', th: 'แม่', en: 'your female parent', e: '👩', ex: 'My mother is a nurse.', exTh: 'แม่ของฉันเป็นพยาบาล' },
          { w: 'father', th: 'พ่อ', en: 'your male parent', e: '👨', ex: 'My father is tall.', exTh: 'พ่อของฉันสูง' },
          { w: 'brother', th: 'พี่ชาย น้องชาย', en: 'a boy or man with the same parents as you', e: '👦', ex: 'I have one brother.', exTh: 'ฉันมีพี่ชายหรือน้องชายหนึ่งคน' },
          { w: 'sister', th: 'พี่สาว น้องสาว', en: 'a girl or woman with the same parents as you', e: '👧', ex: 'She is my sister.', exTh: 'เธอเป็นพี่สาวหรือน้องสาวของฉัน' },
          { w: 'grandmother', th: 'ยาย ย่า', en: 'the mother of your mother or father', e: '👵', ex: 'My grandmother is kind.', exTh: 'คุณยายของฉันใจดี' },
          { w: 'grandfather', th: 'ตา ปู่', en: 'the father of your mother or father', e: '👴', ex: 'My grandfather is old.', exTh: 'คุณตาของฉันแก่แล้ว' },
          { w: 'parents', th: 'พ่อแม่', en: 'your mother and father', e: '👫', ex: 'My parents are at home.', exTh: 'พ่อแม่ของฉันอยู่ที่บ้าน' },
          { w: 'baby', th: 'ทารก เด็กทารก', en: 'a very young child', e: '👶', ex: 'The baby is small.', exTh: 'ทารกตัวเล็ก' },
          { w: 'son', th: 'ลูกชาย', en: 'a boy or man who is someone’s child', e: '🧒', ex: 'He is their son.', exTh: 'เขาเป็นลูกชายของพวกเขา' },
          { w: 'daughter', th: 'ลูกสาว', en: 'a girl or woman who is someone’s child', e: '👩‍👧', ex: 'She is their daughter.', exTh: 'เธอเป็นลูกสาวของพวกเขา' },
          { w: 'big', th: 'ใหญ่', en: 'not small', e: '🐘', ex: 'We have a big house.', exTh: 'เรามีบ้านหลังใหญ่' }
        ],
        listening: {
          title: 'My Family Photo',
          text: 'Mia: This is my family.\nTom: Who is this?\nMia: This is my mother. Her name is Anna.\nTom: And who is this?\nMia: This is my father. He is a teacher. I have one brother and one sister. My brother is ten. My sister is a baby.\nTom: You have a big family!',
          textTh: 'มีย์: นี่คือครอบครัวของฉัน\nทอม: นี่ใคร\nมีย์: นี่คือแม่ของฉัน ชื่อแอนนา\nทอม: แล้วนี่ใคร\nมีย์: นี่คือพ่อของฉัน เขาเป็นครู ฉันมีพี่ชายหรือน้องชายหนึ่งคนและพี่สาวหรือน้องสาวหนึ่งคน พี่ชายของฉันอายุสิบปี น้องสาวของฉันยังเป็นทารก\nทอม: คุณมีครอบครัวใหญ่นะ',
          gist: 'Mia shows Tom a photo of her family: her mother, her father, her brother and her baby sister.',
          questions: [
            { t: 'mc', q: 'Who is Anna?', o: ["Mia's mother", "Mia's sister", "Mia's teacher", "Mia's friend"], a: 0, why: W('Mia says “This is my mother. Her name is Anna.”', 'มีย์พูดว่า “This is my mother. Her name is Anna.” (นี่คือแม่ของฉัน ชื่อแอนนา)') },
            { t: 'tf', q: "Mia's father is a teacher.", a: true, why: W('“This is my father. He is a teacher.”', '“This is my father. He is a teacher.” (พ่อของฉันเป็นครู)') },
            { t: 'mc', q: 'How many brothers does Mia have?', o: ['None', 'One', 'Two', 'Three'], a: 1, why: W('“I have one brother and one sister.”', '“I have one brother and one sister.” (มีพี่/น้องชายหนึ่งคน และพี่/น้องสาวหนึ่งคน)') },
            { t: 'tf', q: "Mia's sister is ten.", a: false, why: W('“My brother is ten. My sister is a baby.” The brother is ten, not the sister.', '“My brother is ten. My sister is a baby.” คนที่อายุสิบปีคือพี่/น้องชาย ไม่ใช่พี่/น้องสาว') },
            { t: 'mc', q: 'What does Tom say about the family?', o: ['It is a big family.', 'It is a small family.', 'It is an old family.', 'It is a new family.'], a: 0, why: W('Tom says “You have a big family!”', 'ทอมพูดว่า “You have a big family!” (คุณมีครอบครัวใหญ่)') },
            { t: 'tf', q: "Mia's sister is a baby.", a: true, why: W('“My sister is a baby.”', '“My sister is a baby.” (น้องสาวของฉันเป็นทารก)') },
            { t: 'mc', q: 'How many sisters does Mia have?', o: ['None', 'One', 'Two', 'Three'], a: 1, why: W('“I have one brother and one sister.” = one sister.', '“I have one brother and one sister.” = พี่/น้องสาวหนึ่งคน') },
            { t: 'mc', q: "What is Mia's father's job?", o: ['Teacher', 'Nurse', 'Driver', 'Student'], a: 0, why: W('“He is a teacher.” “He” means Mia’s father.', '“He is a teacher.” คำว่า “He” หมายถึงพ่อของมีย์') },
            { t: 'tf', q: 'Tom shows a photo of his family.', a: false, why: W('Mia shows her family (“This is my family”). Tom only asks questions.', 'มีย์ต่างหากที่แสดงครอบครัวของเธอ (“This is my family”) ทอมแค่ถามคำถาม') },
            { t: 'mc', q: 'Who is ten years old?', o: ["Mia's brother", "Mia's sister", "Mia's mother", "Mia's father"], a: 0, why: W('“My brother is ten.”', '“My brother is ten.” (พี่/น้องชายของฉันอายุสิบปี)') }
          ],
          dictation: ['I have one brother.', 'This is my mother.', 'She has a big family.', 'My sister is a baby.']
        },
        reading: {
          title: "Ben's Family",
          text: 'My name is Ben. I have a big family. My father is a driver and my mother is a nurse. I have one sister and two brothers. My sister is twelve. My brothers are eight and five. My grandmother has a small house. She has a cat. We go to see her on Sunday. We eat dinner together. We are very happy. I love my family.',
          textTh: 'ฉันชื่อเบน ฉันมีครอบครัวใหญ่ พ่อของฉันเป็นคนขับรถ และแม่ของฉันเป็นพยาบาล ฉันมีพี่สาวหนึ่งคนและน้องชายสองคน พี่สาวของฉันอายุสิบสองปี น้องชายของฉันอายุแปดขวบและห้าขวบ ยายของฉันมีบ้านหลังเล็ก ยายมีแมวหนึ่งตัว เราไปหายายวันอาทิตย์ เรากินอาหารเย็นด้วยกัน เรามีความสุขมาก ฉันรักครอบครัวของฉัน',
          gist: 'Ben has a big family: his parents, one sister and two brothers. They visit his grandmother on Sundays.',
          tip: W('Use have with I, you, we, they. Use has with he, she, it. I have a sister. She has a brother. my = belongs to me, your = belongs to you: my mother, your father.', 'ใช้ have กับ I, you, we, they และใช้ has กับ he, she, it เช่น I have a sister. (ฉันมีพี่สาว) She has a brother. (เธอมีพี่ชาย) my = ของฉัน, your = ของคุณ เช่น my mother (แม่ของฉัน) your father (พ่อของคุณ)'),
          questions: [
            { t: 'mc', q: "What is Ben's father's job?", o: ['Teacher', 'Nurse', 'Driver', 'Student'], a: 2, why: W('“My father is a driver.”', '“My father is a driver.” (พ่อของฉันเป็นคนขับรถ)') },
            { t: 'mc', q: 'How many brothers does Ben have?', o: ['One', 'Two', 'Three', 'Five'], a: 1, why: W('“I have one sister and two brothers.”', '“I have one sister and two brothers.” (มีพี่สาวหนึ่งคน น้องชายสองคน)') },
            { t: 'tf', q: "Ben's sister is twelve.", a: true, why: W('“My sister is twelve.”', '“My sister is twelve.” (พี่สาวของฉันอายุสิบสองปี)') },
            { t: 'tf', q: "Ben's grandfather has a cat.", a: false, why: W('“My grandmother has a small house. She has a cat.” The cat is the grandmother’s, not a grandfather’s.', '“My grandmother has a small house. She has a cat.” แมวเป็นของคุณยาย ไม่ใช่คุณตาหรือคุณปู่') },
            { t: 'mc', q: "When does Ben's family see his grandmother?", o: ['On Monday', 'On Friday', 'On Sunday', 'On Saturday'], a: 2, why: W('“We go to see her on Sunday.”', '“We go to see her on Sunday.” (เราไปหาท่านวันอาทิตย์)') },
            { t: 'mc', q: "What is Ben's mother's job?", o: ['Driver', 'Nurse', 'Teacher', 'Student'], a: 1, why: W('“My mother is a nurse.”', '“my mother is a nurse.” (แม่ของฉันเป็นพยาบาล)') },
            { t: 'tf', q: "Ben's brothers are eight and five.", a: true, why: W('“My brothers are eight and five.”', '“My brothers are eight and five.” (น้องชายของฉันอายุแปดและห้าขวบ)') },
            { t: 'mc', q: 'Who has a small house?', o: ['His grandmother', 'His father', 'His sister', 'His mother'], a: 0, why: W('“My grandmother has a small house.”', '“My grandmother has a small house.” (ยายของฉันมีบ้านหลังเล็ก)') },
            { t: 'tf', q: 'The family eats dinner together.', a: true, why: W('“We eat dinner together.”', '“We eat dinner together.” (เรากินอาหารเย็นด้วยกัน)') },
            { t: 'mc', q: "How many people are in Ben's family? (Ben, father, mother, sisters, brothers)", o: ['Four', 'Five', 'Six', 'Seven'], a: 2, why: W('Ben + father + mother + one sister + two brothers = 6 people.', 'เบน + พ่อ + แม่ + พี่สาวหนึ่งคน + น้องชายสองคน = 6 คน') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ one sister.', a: ['have'], why: W('With “I” we use “have”.', 'ประธาน “I” ใช้ “have”') },
            { q: 'She ___ a big family.', a: ['has'], why: W('With he / she / it we use “has”.', 'ประธาน he / she / it ใช้ “has”') },
            { q: 'I love ___ family.', a: ['my'], why: W('“My” shows the family belongs to me.', '“my” แสดงว่าครอบครัวเป็นของฉัน') },
            { q: 'You have a brother. ___ brother is ten.', a: ['your'], why: W('“Your” belongs to “you”.', '“your” เป็นของ “you” (คุณ)') },
            { q: 'They ___ two sons.', a: ['have'], why: W('With they we use “have”.', 'ประธาน they ใช้ “have”') },
            { q: 'He ___ a small house.', a: ['has'], why: W('“He” goes with “has”.', '“He” ใช้คู่กับ “has”') },
            { q: 'We ___ a big family.', a: ['have'], why: W('With we we use “have”.', 'ประธาน we ใช้ “have”') },
            { q: 'Anna, is this ___ mother? (asking Anna)', a: ['your'], why: W('You ask Anna, so use “your”.', 'ถามแอนนา จึงใช้ “your” (ของคุณ)') }
          ],
          orders: [
            { s: 'I have one brother.', th: 'ฉันมีพี่ชายหรือน้องชายหนึ่งคน', why: W('Subject + have + number + person.', 'ประธาน + have + จำนวน + บุคคล') },
            { s: 'She has a big family.', th: 'เธอมีครอบครัวใหญ่', why: W('She + has + a + big + family. “has” goes with she.', 'She + has + a + big + family และ “has” ใช้กับ she') },
            { s: 'My father is a driver.', th: 'พ่อของฉันเป็นคนขับรถ', why: W('My + person + is + a + job.', 'My + บุคคล + is + a + อาชีพ') },
            { s: 'We have a big house.', th: 'เรามีบ้านหลังใหญ่', why: W('The adjective “big” goes before the noun “house”.', 'คำคุณศัพท์ “big” อยู่หน้าคำนาม “house”') }
          ],
          translate: [
            { th: 'ฉันมีพี่สาวหนึ่งคน', a: ['I have one sister', 'I have a sister'], why: W('ฉันมี = I have. One sister = พี่/น้องสาวหนึ่งคน.', 'ฉันมี = I have และ one sister = พี่/น้องสาวหนึ่งคน') },
            { th: 'พ่อของฉันเป็นครู', a: ['My father is a teacher'], why: W('พ่อของฉัน = My father, เป็น = is, ครู = a teacher.', 'พ่อของฉัน = My father, เป็น = is, ครู = a teacher') },
            { th: 'เธอมีพี่ชายหนึ่งคน', a: ['She has one brother', 'She has a brother'], why: W('เธอ = She, so use “has”.', 'เธอ = She จึงใช้ “has”') },
            { th: 'แม่ของคุณเป็นพยาบาล', a: ['Your mother is a nurse'], why: W('ของคุณ = your: Your mother is a nurse.', 'ของคุณ = your: Your mother is a nurse') }
          ],
          free: {
            prompt: W('Write 3 sentences about your family.', 'เขียน 3 ประโยคเกี่ยวกับครอบครัวของคุณ'),
            sample: 'I have a big family. I have one brother and one sister. My mother is a teacher.',
            checklist: [
              W('I used have or has.', 'ฉันใช้ have หรือ has'),
              W('I used my.', 'ฉันใช้ my'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['This is my family.', 'I have one brother.', 'My mother is a teacher.', 'She has a big family.', 'I love my family.'],
          question: { q: 'Do you have a brother or a sister?', sample: 'Yes, I have one sister.' }
        }
      },

      /* ================= Unit 4 ================= */
      {
        id: 'a1u4', title: 'Jobs', grammar: 'a / an',
        brief: {
          vocab: {
            goal: W('Learn 12 words for jobs and places of work.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับอาชีพและสถานที่ทำงาน'),
            points: [
              W('Ask “What is your job?” and answer “I am a doctor.”', 'ถามว่า “What is your job?” (คุณทำงานอะไร) และตอบว่า “I am a doctor.” (ฉันเป็นหมอ)'),
              W('A doctor works in a hospital. A farmer works on a farm.', 'หมอทำงานในโรงพยาบาล (hospital) ชาวนาทำงานในฟาร์ม (farm)'),
              W('In English a job word comes after “a” or “an”: a nurse, an artist.', 'ในภาษาอังกฤษ คำบอกอาชีพจะอยู่หลัง “a” หรือ “an” เช่น a nurse, an artist')
            ]
          },
          listening: {
            goal: W('Understand two people talking about their jobs.', 'เข้าใจบทสนทนาของสองคนที่พูดเรื่องอาชีพของตัวเอง'),
            points: [
              W('Listen for the job words: nurse, pilot, farmer, artist.', 'ฟังหาคำอาชีพ: nurse, pilot, farmer, artist'),
              W('Listen for who has each job: I, my brother, my sister.', 'ฟังว่าใครทำอาชีพอะไร: I (ฉัน), my brother (พี่/น้องชาย), my sister (พี่/น้องสาว)')
            ]
          },
          reading: {
            goal: W('Read a short text about jobs in a family (about 70 words).', 'อ่านบทความสั้นเกี่ยวกับอาชีพของคนในครอบครัว (ประมาณ 70 คำ)'),
            points: [
              W('Text structure: (1) name, (2) main idea “my family has many jobs”, (3) one sentence for each person, (4) a wish for the future.', 'โครงสร้าง: (1) ชื่อ (2) ใจความสำคัญ “my family has many jobs” (3) หนึ่งประโยคต่อหนึ่งคน (4) ความฝันในอนาคต'),
              W('Look for the job after “is a / an”.', 'หาคำอาชีพที่อยู่หลัง “is a / an”')
            ]
          },
          writing: {
            goal: W('Write about jobs with a and an.', 'เขียนเรื่องอาชีพโดยใช้ a และ an'),
            points: [
              W('Use “a” before a consonant sound: a doctor, a pilot, a driver.', 'ใช้ “a” หน้าคำที่ขึ้นต้นด้วยเสียงพยัญชนะ: a doctor, a pilot, a driver'),
              W('Use “an” before a vowel sound (a, e, i, o, u): an artist, an old man.', 'ใช้ “an” หน้าคำที่ขึ้นต้นด้วยเสียงสระ (a, e, i, o, u): an artist, an old man'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Say what your job is and ask about jobs.', 'พูดบอกอาชีพของคุณและถามเรื่องอาชีพ'),
            points: [
              W('Say “a” and “an” softly. Stress the job word: I am a DOCTOR.', 'ออกเสียง “a” และ “an” เบาๆ แต่เน้นคำอาชีพ: I am a DOCTOR.'),
              W('Raise your voice a little at the end of a question: What is your job?', 'เสียงสูงขึ้นเล็กน้อยท้ายคำถาม: What is your job?')
            ]
          }
        },
        vocab: [
          { w: 'job', th: 'งาน อาชีพ', en: 'the work a person does', e: '💼', ex: 'What is your job?', exTh: 'คุณทำงานอะไร' },
          { w: 'doctor', th: 'หมอ แพทย์', en: 'a person who helps sick people', e: '👨‍⚕️', ex: 'She is a doctor.', exTh: 'เธอเป็นหมอ' },
          { w: 'nurse', th: 'พยาบาล', en: 'a person who helps sick people in a hospital', e: '👩‍⚕️', ex: 'The nurse is kind.', exTh: 'พยาบาลใจดี' },
          { w: 'driver', th: 'คนขับรถ', en: 'a person who drives a car or a bus', e: '🚌', ex: 'My father is a driver.', exTh: 'พ่อของฉันเป็นคนขับรถ' },
          { w: 'farmer', th: 'ชาวนา เกษตรกร', en: 'a person who grows food on a farm', e: '👨‍🌾', ex: 'He is a farmer.', exTh: 'เขาเป็นเกษตรกร' },
          { w: 'cook', th: 'พ่อครัว แม่ครัว', en: 'a person who makes food', e: '👨‍🍳', ex: 'She is a good cook.', exTh: 'เธอเป็นแม่ครัวที่เก่ง' },
          { w: 'waiter', th: 'บริกร พนักงานเสิร์ฟ', en: 'a man who brings food to people in a restaurant', e: '🤵', ex: 'The waiter is very nice.', exTh: 'พนักงานเสิร์ฟใจดีมาก' },
          { w: 'singer', th: 'นักร้อง', en: 'a person who sings songs', e: '🎤', ex: 'She is a good singer.', exTh: 'เธอเป็นนักร้องที่เก่ง' },
          { w: 'pilot', th: 'นักบิน', en: 'a person who flies a plane', e: '👨‍✈️', ex: 'He is a pilot.', exTh: 'เขาเป็นนักบิน' },
          { w: 'artist', th: 'ศิลปิน', en: 'a person who makes pictures or other art', e: '🎨', ex: 'I am an artist.', exTh: 'ฉันเป็นศิลปิน' },
          { w: 'hospital', th: 'โรงพยาบาล', en: 'a place where doctors and nurses help sick people', e: '🏥', ex: 'The doctor is at the hospital.', exTh: 'หมออยู่ที่โรงพยาบาล' },
          { w: 'farm', th: 'ฟาร์ม ไร่นา', en: 'a place where people grow food or have animals', e: '🚜', ex: 'The farmer has a big farm.', exTh: 'ชาวนามีฟาร์มใหญ่' }
        ],
        listening: {
          title: 'What Is Your Job?',
          text: 'Sam: Hello, Lisa. What is your job?\nLisa: I am a nurse. I am at the hospital every day. What is your job, Sam?\nSam: I am a pilot. My brother is a farmer. He has a big farm.\nLisa: A pilot and a farmer! My sister is an artist.\nSam: An artist? That is a nice job.',
          textTh: 'แซม: สวัสดีลิซ่า คุณทำงานอะไร\nลิซ่า: ฉันเป็นพยาบาล ฉันอยู่ที่โรงพยาบาลทุกวัน แล้วคุณทำงานอะไรแซม\nแซม: ฉันเป็นนักบิน พี่ชายของฉันเป็นเกษตรกร เขามีฟาร์มใหญ่\nลิซ่า: นักบินกับเกษตรกร! พี่สาวของฉันเป็นศิลปิน\nแซม: ศิลปินเหรอ เป็นงานที่ดีนะ',
          gist: 'Sam and Lisa talk about jobs. Lisa is a nurse, Sam is a pilot, Sam’s brother is a farmer and Lisa’s sister is an artist.',
          questions: [
            { t: 'mc', q: "What is Lisa's job?", o: ['Doctor', 'Nurse', 'Pilot', 'Cook'], a: 1, why: W('Lisa says “I am a nurse.”', 'ลิซ่าพูดว่า “I am a nurse.” (ฉันเป็นพยาบาล)') },
            { t: 'mc', q: "What is Sam's job?", o: ['Farmer', 'Artist', 'Pilot', 'Driver'], a: 2, why: W('Sam says “I am a pilot.”', 'แซมพูดว่า “I am a pilot.” (ฉันเป็นนักบิน)') },
            { t: 'tf', q: "Sam's brother is a farmer.", a: true, why: W('Sam says “My brother is a farmer.”', 'แซมพูดว่า “My brother is a farmer.” (พี่/น้องชายของฉันเป็นเกษตรกร)') },
            { t: 'tf', q: 'Lisa is a pilot.', a: false, why: W('Lisa is a nurse. Sam is the pilot.', 'ลิซ่าเป็นพยาบาล แซมต่างหากที่เป็นนักบิน') },
            { t: 'mc', q: "What is Lisa's sister's job?", o: ['Nurse', 'Artist', 'Driver', 'Singer'], a: 1, why: W('Lisa says “My sister is an artist.”', 'ลิซ่าพูดว่า “My sister is an artist.” (พี่/น้องสาวของฉันเป็นศิลปิน)') },
            { t: 'mc', q: 'Where is Lisa every day?', o: ['At the farm', 'At the hospital', 'At home', 'At school'], a: 1, why: W('“I am at the hospital every day.”', '“I am at the hospital every day.” (ฉันอยู่ที่โรงพยาบาลทุกวัน)') },
            { t: 'tf', q: "Sam's brother has a small farm.", a: false, why: W('Sam says “He has a big farm.” Big is not small.', 'แซมพูดว่า “He has a big farm.” big (ใหญ่) ไม่ใช่ small (เล็ก)') },
            { t: 'mc', q: 'What does Sam say about the artist’s job?', o: ['It is a nice job.', 'It is a bad job.', 'It is a hard job.', 'It is an old job.'], a: 0, why: W('Sam says “That is a nice job.”', 'แซมพูดว่า “That is a nice job.” (เป็นงานที่ดีนะ)') },
            { t: 'tf', q: "Sam's sister is an artist.", a: false, why: W('Lisa’s sister is the artist, not Sam’s sister.', 'พี่/น้องสาวของลิซ่าต่างหากที่เป็นศิลปิน ไม่ใช่ของแซม') },
            { t: 'mc', q: 'How many people are talking?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('Two people talk: Sam and Lisa.', 'มีสองคนคุยกัน คือแซมและลิซ่า') }
          ],
          dictation: ['I am a pilot.', 'She is an artist.', 'What is your job?', 'He has a big farm.']
        },
        reading: {
          title: 'Jobs in My Family',
          text: 'My name is Nok. My family has many jobs. My father is a farmer. He has a small farm. My mother is a nurse. She is at the hospital every day. My brother is a driver. He has a new car. My sister is an artist. She is very good. I am a student, but I want to be a doctor. A doctor has a good job.',
          textTh: 'ฉันชื่อนก ครอบครัวของฉันมีหลายอาชีพ พ่อของฉันเป็นเกษตรกร ท่านมีฟาร์มเล็กๆ แม่ของฉันเป็นพยาบาล แม่อยู่ที่โรงพยาบาลทุกวัน พี่ชายของฉันเป็นคนขับรถ เขามีรถใหม่ พี่สาวของฉันเป็นศิลปิน เธอเก่งมาก ฉันเป็นนักเรียน แต่ฉันอยากเป็นหมอ หมอมีงานที่ดี',
          gist: 'Nok’s family has many jobs: farmer, nurse, driver and artist. Nok is a student and wants to be a doctor.',
          tip: W('Use “a” before a consonant sound (a farmer, a nurse) and “an” before a vowel sound (an artist). Example: She is an artist. He is a driver.', 'ใช้ “a” หน้าคำที่ขึ้นต้นด้วยเสียงพยัญชนะ (a farmer, a nurse) และใช้ “an” หน้าคำที่ขึ้นต้นด้วยเสียงสระ (an artist) เช่น She is an artist. (เธอเป็นศิลปิน) He is a driver. (เขาเป็นคนขับรถ)'),
          questions: [
            { t: 'mc', q: "What is Nok's father's job?", o: ['Driver', 'Farmer', 'Nurse', 'Doctor'], a: 1, why: W('“My father is a farmer.”', '“My father is a farmer.” (พ่อของฉันเป็นเกษตรกร)') },
            { t: 'tf', q: "Nok's mother is a nurse.", a: true, why: W('“My mother is a nurse.”', '“My mother is a nurse.” (แม่ของฉันเป็นพยาบาล)') },
            { t: 'mc', q: "Where is Nok's mother every day?", o: ['At the farm', 'At school', 'At the hospital', 'At home'], a: 2, why: W('“She is at the hospital every day.”', '“She is at the hospital every day.” (แม่อยู่ที่โรงพยาบาลทุกวัน)') },
            { t: 'tf', q: "Nok's brother is a pilot.", a: false, why: W('“My brother is a driver.” He is a driver, not a pilot.', '“My brother is a driver.” เขาเป็นคนขับรถ ไม่ใช่นักบิน') },
            { t: 'mc', q: "What does Nok's brother have?", o: ['A new car', 'A big farm', 'A small house', 'A cat'], a: 0, why: W('“He has a new car.”', '“He has a new car.” (เขามีรถใหม่)') },
            { t: 'mc', q: 'Who is an artist?', o: ['Her mother', 'Her father', 'Her sister', 'Her brother'], a: 2, why: W('“My sister is an artist.”', '“My sister is an artist.” (พี่สาวของฉันเป็นศิลปิน)') },
            { t: 'tf', q: 'Nok is a doctor.', a: false, why: W('“I am a student, but I want to be a doctor.” She wants to be a doctor, but she is a student now.', '“I am a student, but I want to be a doctor.” เธออยากเป็นหมอ แต่ตอนนี้เป็นนักเรียน') },
            { t: 'mc', q: 'What does Nok want to be?', o: ['A nurse', 'An artist', 'A farmer', 'A doctor'], a: 3, why: W('“I want to be a doctor.”', '“I want to be a doctor.” (ฉันอยากเป็นหมอ)') },
            { t: 'tf', q: "Nok's father has a big farm.", a: false, why: W('“He has a small farm.” Small is not big.', '“He has a small farm.” small (เล็ก) ไม่ใช่ big (ใหญ่)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['My sister is an artist.', 'My sister is a artist.', 'My sister is an driver.', 'My sister an artist.'], a: 0, why: W('“Artist” starts with a vowel sound, so we use “an”. We also need “is”.', '“artist” ขึ้นต้นด้วยเสียงสระ จึงใช้ “an” และต้องมี “is” ด้วย') }
          ]
        },
        writing: {
          fills: [
            { q: 'I am ___ doctor.', a: ['a'], why: W('“Doctor” starts with a consonant sound, so we use “a”.', '“doctor” ขึ้นต้นด้วยเสียงพยัญชนะ จึงใช้ “a”') },
            { q: 'She is ___ artist.', a: ['an'], why: W('“Artist” starts with a vowel sound, so we use “an”.', '“artist” ขึ้นต้นด้วยเสียงสระ จึงใช้ “an”') },
            { q: 'He is ___ pilot.', a: ['a'], why: W('“Pilot” starts with a consonant sound: a pilot.', '“pilot” ขึ้นต้นด้วยเสียงพยัญชนะ: a pilot') },
            { q: 'He is ___ old man.', a: ['an'], why: W('“Old” starts with a vowel sound: an old man.', '“old” ขึ้นต้นด้วยเสียงสระ: an old man') },
            { q: 'What is your ___?', a: ['job'], why: W('“What is your job?” asks about work.', '“What is your job?” ใช้ถามอาชีพ') },
            { q: 'My father is a ___. He has a farm.', a: ['farmer'], why: W('A person who has a farm is a farmer.', 'คนที่มีฟาร์มคือ farmer (เกษตรกร)') },
            { q: '___ you a nurse?', a: ['are'], why: W('With “you” we use “are”: Are you …?', 'ประธาน “you” ใช้ “are”: Are you …?') },
            { q: 'My sister is ___ singer.', a: ['a'], why: W('“Singer” starts with a consonant sound: a singer.', '“singer” ขึ้นต้นด้วยเสียงพยัญชนะ: a singer') }
          ],
          orders: [
            { s: 'I am a nurse.', th: 'ฉันเป็นพยาบาล', why: W('Subject + am + a + job.', 'ประธาน + am + a + อาชีพ') },
            { s: 'What is your job?', th: 'คุณทำงานอะไร', why: W('Question: What + is + your + job?', 'คำถาม: What + is + your + job?') },
            { s: 'She is an artist.', th: 'เธอเป็นศิลปิน', why: W('“Artist” starts with a vowel sound, so we use “an”.', '“artist” ขึ้นต้นด้วยเสียงสระ จึงใช้ “an”') },
            { s: 'He is a farmer.', th: 'เขาเป็นเกษตรกร', why: W('Subject + is + a + job.', 'ประธาน + is + a + อาชีพ') }
          ],
          translate: [
            { th: 'ฉันเป็นหมอ', a: ['I am a doctor', "I'm a doctor"], why: W('ฉัน = I, เป็น = am, หมอ = a doctor.', 'ฉัน = I, เป็น = am, หมอ = a doctor') },
            { th: 'เธอเป็นศิลปิน', a: ['She is an artist', "She's an artist"], why: W('“Artist” starts with a vowel sound: an artist.', '“artist” ขึ้นต้นด้วยเสียงสระ: an artist') },
            { th: 'พ่อของฉันเป็นคนขับรถ', a: ['My father is a driver'], why: W('พ่อของฉัน = My father, เป็น = is, คนขับรถ = a driver.', 'พ่อของฉัน = My father, เป็น = is, คนขับรถ = a driver') },
            { th: 'คุณทำงานอะไร', a: ['What is your job', "What's your job"], why: W('A fixed question: What is your job?', 'คำถามที่ใช้เป็นแบบตายตัว: What is your job?') }
          ],
          free: {
            prompt: W('Write 3 sentences about jobs in your family or your friends.', 'เขียน 3 ประโยคเกี่ยวกับอาชีพของคนในครอบครัวหรือเพื่อนของคุณ'),
            sample: 'My father is a driver. My mother is a nurse. My friend is an artist.',
            checklist: [
              W('I used a or an before each job.', 'ฉันใช้ a หรือ an หน้าอาชีพทุกคำ'),
              W('I used am / is / are correctly.', 'ฉันใช้ am / is / are ถูกต้อง'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['What is your job?', 'I am a doctor.', 'She is an artist.', 'My father is a farmer.', 'He is a good driver.'],
          question: { q: 'What is your job?', sample: 'I am a student.' }
        }
      },

      /* ================= Unit 5 ================= */
      {
        id: 'a1u5', title: 'Daily Routine', grammar: 'present simple, telling the time',
        brief: {
          vocab: {
            goal: W('Learn 12 words for your day and your daily habits.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับกิจวัตรประจำวัน'),
            points: [
              W('Meals: breakfast (morning), lunch (middle of the day), dinner (evening).', 'มื้ออาหาร: breakfast (เช้า), lunch (กลางวัน), dinner (เย็น)'),
              W('Time words: morning, night, early.', 'คำบอกช่วงเวลา: morning (ตอนเช้า), night (กลางคืน), early (เช้า/เร็ว)')
            ]
          },
          listening: {
            goal: W('Understand someone talking about their day and the time.', 'เข้าใจคนที่เล่าเรื่องวันของเขาและบอกเวลา'),
            points: [
              W('Listen for the time after “at”: at six, at eight.', 'ฟังเวลาที่อยู่หลัง “at”: at six, at eight'),
              W('Listen for the activity: wake up, have breakfast, start work.', 'ฟังกิจกรรม: wake up (ตื่น), have breakfast (กินอาหารเช้า), start work (เริ่มงาน)')
            ]
          },
          reading: {
            goal: W('Read a short text about a daily routine (about 80 words).', 'อ่านบทความสั้นเกี่ยวกับกิจวัตรประจำวัน (ประมาณ 80 คำ)'),
            points: [
              W('Text structure: (1) who, (2) the day in time order, (3) the end of the day.', 'โครงสร้าง: (1) เป็นใคร (2) เล่าวันตามลำดับเวลา (3) ปิดท้ายด้วยตอนจบของวัน'),
              W('Look for time words: at six, at half past six, in the evening.', 'หาคำบอกเวลา: at six, at half past six, in the evening')
            ]
          },
          writing: {
            goal: W('Write about your day with the present simple.', 'เขียนเรื่องวันของคุณด้วย present simple'),
            points: [
              W('I / you / we / they + verb: I wake up. We have lunch.', 'I / you / we / they + กริยา: I wake up. We have lunch.'),
              W('he / she + verb + s: She starts work. He has breakfast (have → has).', 'he / she + กริยา + s: She starts work. He has breakfast (have → has)'),
              W('Time: 7:00 = seven o’clock · 7:30 = half past seven · use “at” + time.', 'เวลา: 7:00 = seven o’clock · 7:30 = half past seven · ใช้ “at” + เวลา'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Say what you do every day and say the time.', 'พูดว่าคุณทำอะไรทุกวันและบอกเวลา'),
            points: [
              W('Say the time clearly: six, seven, eight.', 'พูดเวลาให้ชัด: six, seven, eight'),
              W('Say the “s” at the end: starts, finishes.', 'ออกเสียง “s” ท้ายคำ: starts, finishes')
            ]
          }
        },
        vocab: [
          { w: 'wake up', th: 'ตื่นนอน', en: 'to stop sleeping', e: '⏰', ex: 'I wake up at six.', exTh: 'ฉันตื่นนอนตอนหกโมง' },
          { w: 'breakfast', th: 'อาหารเช้า', en: 'the first meal of the day', e: '🍳', ex: 'I eat breakfast at seven.', exTh: 'ฉันกินอาหารเช้าตอนเจ็ดโมง' },
          { w: 'lunch', th: 'อาหารกลางวัน', en: 'the meal in the middle of the day', e: '🍱', ex: 'We have lunch at twelve.', exTh: 'เรากินอาหารกลางวันตอนเที่ยง' },
          { w: 'dinner', th: 'อาหารเย็น', en: 'the meal in the evening', e: '🍽️', ex: 'Dinner is at six.', exTh: 'อาหารเย็นคือหกโมงเย็น' },
          { w: 'work', th: 'ทำงาน งาน', en: 'to do your job', e: '🏢', ex: 'I work every day.', exTh: 'ฉันทำงานทุกวัน' },
          { w: 'start', th: 'เริ่ม', en: 'to begin', e: '▶️', ex: 'I start work at nine.', exTh: 'ฉันเริ่มงานตอนเก้าโมง' },
          { w: 'finish', th: 'เสร็จ จบ', en: 'to end', e: '🏁', ex: 'I finish work at five.', exTh: 'ฉันเลิกงานตอนห้าโมงเย็น' },
          { w: 'sleep', th: 'นอนหลับ', en: 'to rest with your eyes closed', e: '😴', ex: 'I sleep at ten.', exTh: 'ฉันนอนตอนสี่ทุ่ม' },
          { w: 'time', th: 'เวลา', en: 'what a clock shows', e: '🕒', ex: 'What time is it?', exTh: 'ตอนนี้กี่โมง' },
          { w: 'morning', th: 'ตอนเช้า', en: 'the early part of the day', e: '🌅', ex: 'I read in the morning.', exTh: 'ฉันอ่านหนังสือตอนเช้า' },
          { w: 'night', th: 'กลางคืน', en: 'the time when it is dark', e: '🌙', ex: 'I sleep well at night.', exTh: 'ฉันนอนหลับดีตอนกลางคืน' },
          { w: 'early', th: 'เช้า เร็ว', en: 'before the usual time', e: '🐓', ex: 'I wake up early.', exTh: 'ฉันตื่นนอนเช้า' }
        ],
        listening: {
          title: "Tom's Day",
          text: 'Mia: What time do you wake up, Tom?\nTom: I wake up at six o’clock. I have breakfast at seven.\nMia: When do you start work?\nTom: I start work at eight and I finish at five. I have lunch at twelve.\nMia: What time do you sleep?\nTom: I sleep at ten o’clock.',
          textTh: 'มีย์: ทอมคุณตื่นนอนกี่โมง\nทอม: ฉันตื่นนอนตอนหกโมง ฉันกินอาหารเช้าตอนเจ็ดโมง\nมีย์: คุณเริ่มงานเมื่อไหร่\nทอม: ฉันเริ่มงานตอนแปดโมงและเลิกตอนห้าโมงเย็น ฉันกินอาหารกลางวันตอนเที่ยง\nมีย์: คุณนอนกี่โมง\nทอม: ฉันนอนตอนสี่ทุ่ม',
          gist: 'Tom tells Mia about his day: he wakes up at six, starts work at eight, finishes at five and sleeps at ten.',
          questions: [
            { t: 'mc', q: 'What time does Tom wake up?', o: ['At five', 'At six', 'At seven', 'At eight'], a: 1, why: W('“I wake up at six o’clock.”', '“I wake up at six o’clock.” (ฉันตื่นนอนตอนหกโมง)') },
            { t: 'mc', q: 'What time does Tom have breakfast?', o: ['At six', 'At seven', 'At eight', 'At nine'], a: 1, why: W('“I have breakfast at seven.”', '“I have breakfast at seven.” (ฉันกินอาหารเช้าตอนเจ็ดโมง)') },
            { t: 'mc', q: 'What time does Tom start work?', o: ['At seven', 'At eight', 'At nine', 'At ten'], a: 1, why: W('“I start work at eight.”', '“I start work at eight.” (ฉันเริ่มงานตอนแปดโมง)') },
            { t: 'mc', q: 'What time does Tom finish work?', o: ['At three', 'At four', 'At five', 'At six'], a: 2, why: W('“I finish at five.”', '“I finish at five.” (ฉันเลิกตอนห้าโมงเย็น)') },
            { t: 'mc', q: 'What time is lunch?', o: ['At eleven', 'At twelve', 'At one', 'At two'], a: 1, why: W('“I have lunch at twelve.”', '“I have lunch at twelve.” (ฉันกินอาหารกลางวันตอนเที่ยง)') },
            { t: 'mc', q: 'What time does Tom sleep?', o: ['At eight', 'At nine', 'At ten', 'At eleven'], a: 2, why: W('“I sleep at ten o’clock.”', '“I sleep at ten o’clock.” (ฉันนอนตอนสี่ทุ่ม)') },
            { t: 'tf', q: 'Tom wakes up at seven.', a: false, why: W('Tom wakes up at six. He has breakfast at seven.', 'ทอมตื่นตอนหกโมง ส่วนตอนเจ็ดโมงเป็นเวลากินอาหารเช้า') },
            { t: 'tf', q: 'Tom finishes work at five.', a: true, why: W('“I finish at five.”', '“I finish at five.” (ฉันเลิกตอนห้าโมงเย็น)') },
            { t: 'tf', q: 'Tom has lunch at one.', a: false, why: W('He has lunch at twelve.', 'เขากินอาหารกลางวันตอนเที่ยง (twelve)') },
            { t: 'mc', q: 'What does Mia ask first?', o: ['What time do you wake up?', 'When do you start work?', 'What time do you sleep?', 'What is your job?'], a: 0, why: W('Mia’s first question is “What time do you wake up, Tom?”', 'คำถามแรกของมีย์คือ “What time do you wake up, Tom?”') }
          ],
          dictation: ['I wake up at six.', 'She starts work at eight.', 'We have lunch at twelve.', 'What time is it?']
        },
        reading: {
          title: "Anna's Day",
          text: 'Anna is a nurse. She wakes up at six o’clock. She has breakfast at half past six. She goes to the hospital at seven. She starts work at eight. She has lunch at twelve. She finishes work at four. In the evening she cooks dinner for her family. She sleeps at half past ten. On Sunday she does not work. She stays at home with her family. Anna likes her job.',
          textTh: 'แอนนาเป็นพยาบาล เธอตื่นนอนตอนหกโมง เธอกินอาหารเช้าตอนหกโมงครึ่ง เธอไปโรงพยาบาลตอนเจ็ดโมง เธอเริ่มงานตอนแปดโมง เธอกินอาหารกลางวันตอนเที่ยง เธอเลิกงานตอนสี่โมงเย็น ตอนเย็นเธอทำอาหารเย็นให้ครอบครัว เธอนอนตอนสี่ทุ่มครึ่ง วันอาทิตย์เธอไม่ทำงาน เธออยู่บ้านกับครอบครัว แอนนาชอบงานของเธอ',
          gist: 'Anna is a nurse. The text tells her day from six in the morning to half past ten at night.',
          tip: W('With he / she we add -s to the verb: She wakes up. She starts work. But have → has: She has lunch. Time: 6:30 = half past six.', 'กับ he / she ต้องเติม -s ท้ายกริยา: She wakes up. She starts work. แต่ have → has: She has lunch. เวลา: 6:30 = half past six (หกโมงครึ่ง)'),
          questions: [
            { t: 'mc', q: "What is Anna's job?", o: ['Doctor', 'Nurse', 'Teacher', 'Driver'], a: 1, why: W('“Anna is a nurse.”', '“Anna is a nurse.” (แอนนาเป็นพยาบาล)') },
            { t: 'mc', q: 'What time does Anna wake up?', o: ['At five', 'At six', 'At seven', 'At eight'], a: 1, why: W('“She wakes up at six o’clock.”', '“She wakes up at six o’clock.” (เธอตื่นตอนหกโมง)') },
            { t: 'mc', q: 'When does she have breakfast?', o: ['At six', 'At half past six', 'At seven', 'At half past seven'], a: 1, why: W('“She has breakfast at half past six.”', '“She has breakfast at half past six.” (เธอกินอาหารเช้าตอนหกโมงครึ่ง)') },
            { t: 'tf', q: 'Anna starts work at eight.', a: true, why: W('“She starts work at eight.”', '“She starts work at eight.” (เธอเริ่มงานตอนแปดโมง)') },
            { t: 'mc', q: 'What time does she finish work?', o: ['At two', 'At three', 'At four', 'At five'], a: 2, why: W('“She finishes work at four.”', '“She finishes work at four.” (เธอเลิกงานตอนสี่โมงเย็น)') },
            { t: 'tf', q: 'Anna has lunch at one.', a: false, why: W('“She has lunch at twelve.”', '“She has lunch at twelve.” (เธอกินอาหารกลางวันตอนเที่ยง)') },
            { t: 'mc', q: 'Who does Anna cook dinner for?', o: ['Her friends', 'Her family', 'Her teacher', 'Her patients'], a: 1, why: W('“She cooks dinner for her family.”', '“She cooks dinner for her family.” (เธอทำอาหารเย็นให้ครอบครัว)') },
            { t: 'tf', q: 'Anna sleeps at ten o’clock.', a: false, why: W('She sleeps at half past ten, not at ten.', 'เธอนอนตอนสี่ทุ่มครึ่ง (half past ten) ไม่ใช่สี่ทุ่มตรง') },
            { t: 'mc', q: 'Where does Anna go at seven?', o: ['To school', 'To the farm', 'To the hospital', 'To a shop'], a: 2, why: W('“She goes to the hospital at seven.”', '“She goes to the hospital at seven.” (เธอไปโรงพยาบาลตอนเจ็ดโมง)') },
            { t: 'tf', q: 'Anna likes her job.', a: true, why: W('The last sentence says “Anna likes her job.”', 'ประโยคสุดท้ายบอกว่า “Anna likes her job.” (แอนนาชอบงานของเธอ)') }
          ]
        },
        writing: {
          fills: [
            { q: 'I wake ___ at six.', a: ['up'], why: W('“Wake up” means to stop sleeping.', '“wake up” แปลว่า ตื่นนอน') },
            { q: 'She ___ (start) work at eight.', a: ['starts'], why: W('With “she” we add -s: starts.', 'ประธาน “she” ต้องเติม -s: starts') },
            { q: 'He ___ (finish) work at five.', a: ['finishes'], why: W('With “he” we add -es after sh: finishes.', 'ประธาน “he” กริยาลงท้าย sh เติม -es: finishes') },
            { q: 'We ___ (have) lunch at twelve.', a: ['have'], why: W('With “we” we use the base verb: have.', 'ประธาน “we” ใช้กริยาช่องเดิม: have') },
            { q: 'What ___ is it?', a: ['time'], why: W('“What time is it?” asks the time.', '“What time is it?” ใช้ถามเวลา') },
            { q: 'It is half ___ seven. (7:30)', a: ['past'], why: W('7:30 = half past seven.', '7:30 = half past seven (เจ็ดโมงครึ่ง)') },
            { q: 'I sleep ___ night.', a: ['at'], why: W('We say “at night”.', 'เราใช้ “at night” (ตอนกลางคืน)') },
            { q: 'He ___ (have) breakfast at seven.', a: ['has'], why: W('With “he”, have changes to has.', 'ประธาน “he” กริยา have เปลี่ยนเป็น has') }
          ],
          orders: [
            { s: 'I wake up at six.', th: 'ฉันตื่นนอนตอนหกโมง', why: W('Subject + verb + at + time.', 'ประธาน + กริยา + at + เวลา') },
            { s: 'She starts work at eight.', th: 'เธอเริ่มงานตอนแปดโมง', why: W('She + starts + work + at + time. Add -s with “she”.', 'She + starts + work + at + เวลา และต้องเติม -s กับ “she”') },
            { s: 'What time is it?', th: 'ตอนนี้กี่โมง', why: W('Question: What + time + is + it?', 'คำถาม: What + time + is + it?') },
            { s: 'We have lunch at twelve.', th: 'เรากินอาหารกลางวันตอนเที่ยง', why: W('Subject + have + meal + at + time.', 'ประธาน + have + มื้ออาหาร + at + เวลา') }
          ],
          translate: [
            { th: 'ฉันตื่นนอนตอนหกโมง', a: ['I wake up at six', "I wake up at six o'clock"], why: W('ตื่นนอน = wake up, ตอนหกโมง = at six.', 'ตื่นนอน = wake up, ตอนหกโมง = at six') },
            { th: 'เธอเริ่มงานตอนแปดโมง', a: ['She starts work at eight'], why: W('เธอ = she, so the verb takes -s: starts.', 'เธอ = she กริยาจึงต้องเติม -s: starts') },
            { th: 'ตอนนี้กี่โมง', a: ['What time is it', "What's the time"], why: W('A fixed question: What time is it?', 'คำถามที่ใช้เป็นแบบตายตัว: What time is it?') },
            { th: 'เรากินอาหารกลางวันตอนเที่ยง', a: ['We have lunch at twelve'], why: W('เรา = we, กิน (a meal) = have, ตอนเที่ยง = at twelve.', 'เรา = we, กิน (มื้ออาหาร) = have, ตอนเที่ยง = at twelve') }
          ],
          free: {
            prompt: W('Write 3 sentences about your day. Say the time.', 'เขียน 3 ประโยคเกี่ยวกับวันของคุณ และบอกเวลาด้วย'),
            sample: 'I wake up at six. I have breakfast at seven. I start work at eight.',
            checklist: [
              W('I used the present simple.', 'ฉันใช้ present simple'),
              W('I wrote a time with “at”.', 'ฉันเขียนเวลาด้วย “at”'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I wake up at six.', 'I have breakfast at seven.', 'She starts work at eight.', 'We have lunch at twelve.', 'What time is it?'],
          question: { q: 'What time do you wake up?', sample: 'I wake up at six.' }
        }
      },

      /* ================= Unit 6 ================= */
      {
        id: 'a1u6', title: 'Food & Drinks', grammar: 'some / any',
        brief: {
          vocab: {
            goal: W('Learn 12 words for food and drinks.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับอาหารและเครื่องดื่ม'),
            points: [
              W('Food: rice, bread, egg, fish, apple. Drinks: milk, water, tea, coffee.', 'อาหาร: rice, bread, egg, fish, apple เครื่องดื่ม: milk, water, tea, coffee'),
              W('We “eat” food and “drink” drinks.', 'เรา “eat” (กิน) อาหาร และ “drink” (ดื่ม) เครื่องดื่ม'),
              W('Say “I am hungry” when you want food.', 'พูดว่า “I am hungry” เมื่อรู้สึกหิว')
            ]
          },
          listening: {
            goal: W('Understand a short talk about what food is at home.', 'เข้าใจบทสนทนาสั้นๆ เกี่ยวกับอาหารที่มีที่บ้าน'),
            points: [
              W('Listen for “some” (we have it) and “not any” (we do not have it).', 'ฟังคำว่า “some” (มี) และ “not any” (ไม่มี)'),
              W('Write down the food words you hear.', 'จดคำอาหารที่ได้ยิน')
            ]
          },
          reading: {
            goal: W('Read a short text about breakfast (about 75 words).', 'อ่านบทความสั้นเกี่ยวกับอาหารเช้า (ประมาณ 75 คำ)'),
            points: [
              W('Text structure: (1) who, (2) what I eat and drink, (3) what other people eat, (4) ending.', 'โครงสร้าง: (1) เป็นใคร (2) ฉันกินและดื่มอะไร (3) คนอื่นกินอะไร (4) ประโยคปิด'),
              W('Look for “some” and “any” in the sentences.', 'หาคำว่า “some” และ “any” ในประโยค')
            ]
          },
          writing: {
            goal: W('Write about food with some and any.', 'เขียนเรื่องอาหารโดยใช้ some และ any'),
            points: [
              W('Use “some” in a positive sentence: I have some rice.', 'ใช้ “some” ในประโยคบอกเล่า: I have some rice. (ฉันมีข้าวอยู่บ้าง)'),
              W('Use “any” in a question or after “not”: Do you have any milk? We do not have any bread.', 'ใช้ “any” ในคำถามหรือหลัง not: Do you have any milk? (คุณมีนมไหม) We do not have any bread. (เราไม่มีขนมปังเลย)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Ask for food and drinks politely.', 'ขออาหารและเครื่องดื่มอย่างสุภาพ'),
            points: [
              W('Use “please”: Water, please.', 'ใช้ “please”: Water, please.'),
              W('Say “some” and “any” clearly.', 'ออกเสียง “some” และ “any” ให้ชัด')
            ]
          }
        },
        vocab: [
          { w: 'rice', th: 'ข้าว', en: 'a small white food from Asia', e: '🍚', ex: 'I eat rice every day.', exTh: 'ฉันกินข้าวทุกวัน' },
          { w: 'bread', th: 'ขนมปัง', en: 'food made from flour', e: '🍞', ex: 'I have some bread.', exTh: 'ฉันมีขนมปังอยู่บ้าง' },
          { w: 'egg', th: 'ไข่', en: 'a food from a chicken', e: '🥚', ex: 'I eat an egg for breakfast.', exTh: 'ฉันกินไข่เป็นอาหารเช้า' },
          { w: 'fish', th: 'ปลา', en: 'an animal from water; a food', e: '🐟', ex: 'We have fish for dinner.', exTh: 'เรากินปลาเป็นอาหารเย็น' },
          { w: 'apple', th: 'แอปเปิล', en: 'a round red or green fruit', e: '🍎', ex: 'An apple is a fruit.', exTh: 'แอปเปิลเป็นผลไม้' },
          { w: 'milk', th: 'นม', en: 'a white drink', e: '🥛', ex: 'I drink milk in the morning.', exTh: 'ฉันดื่มนมตอนเช้า' },
          { w: 'water', th: 'น้ำ', en: 'a drink with no colour', e: '💧', ex: 'Water, please.', exTh: 'ขอน้ำหน่อย' },
          { w: 'tea', th: 'ชา', en: 'a hot drink made with leaves', e: '🍵', ex: 'She drinks tea.', exTh: 'เธอดื่มชา' },
          { w: 'coffee', th: 'กาแฟ', en: 'a hot brown drink', e: '☕', ex: 'My mother drinks coffee.', exTh: 'แม่ของฉันดื่มกาแฟ' },
          { w: 'hungry', th: 'หิว', en: 'you want to eat', e: '😋', ex: 'I am hungry.', exTh: 'ฉันหิว' },
          { w: 'food', th: 'อาหาร', en: 'what people eat', e: '🍲', ex: 'Do you have any food?', exTh: 'คุณมีอาหารไหม' },
          { w: 'drink', th: 'ดื่ม เครื่องดื่ม', en: 'to take water or tea into your mouth', e: '🥤', ex: 'I drink water.', exTh: 'ฉันดื่มน้ำ' }
        ],
        listening: {
          title: 'Food at Home',
          text: 'Ben: I am hungry. Do you have any food?\nMia: Yes. We have some rice and some fish.\nBen: Do you have any bread?\nMia: No, we do not have any bread. But we have some eggs.\nBen: I like eggs. Do you have any milk?\nMia: Sorry, we do not have any milk. We have some water and some tea.\nBen: Water, please.',
          textTh: 'เบน: ฉันหิว คุณมีอาหารไหม\nมีย์: มี เรามีข้าวและปลาอยู่บ้าง\nเบน: คุณมีขนมปังไหม\nมีย์: ไม่มี เราไม่มีขนมปังเลย แต่เรามีไข่อยู่บ้าง\nเบน: ฉันชอบไข่ คุณมีนมไหม\nมีย์: ขอโทษนะ เราไม่มีนมเลย เรามีน้ำและชาอยู่บ้าง\nเบน: ขอน้ำนะ',
          gist: 'Ben is hungry. Mia has rice, fish, eggs, water and tea, but no bread and no milk.',
          questions: [
            { t: 'tf', q: 'Ben is hungry.', a: true, why: W('Ben says “I am hungry.”', 'เบนพูดว่า “I am hungry.” (ฉันหิว)') },
            { t: 'mc', q: 'What food does Mia have?', o: ['Rice and fish', 'Bread and milk', 'Apples and tea', 'Coffee and bread'], a: 0, why: W('“We have some rice and some fish.”', '“We have some rice and some fish.” (เรามีข้าวและปลา)') },
            { t: 'tf', q: 'Mia has some bread.', a: false, why: W('“We do not have any bread.”', '“We do not have any bread.” (เราไม่มีขนมปังเลย)') },
            { t: 'mc', q: 'What else does Mia have to eat?', o: ['Eggs', 'Apples', 'Chicken', 'Noodles'], a: 0, why: W('“But we have some eggs.”', '“But we have some eggs.” (แต่เรามีไข่อยู่บ้าง)') },
            { t: 'tf', q: 'Ben does not like eggs.', a: false, why: W('Ben says “I like eggs.”', 'เบนพูดว่า “I like eggs.” (ฉันชอบไข่)') },
            { t: 'tf', q: 'Mia has some milk.', a: false, why: W('“We do not have any milk.”', '“We do not have any milk.” (เราไม่มีนมเลย)') },
            { t: 'mc', q: 'What drinks does Mia have?', o: ['Water and tea', 'Milk and coffee', 'Tea and milk', 'Coffee and water'], a: 0, why: W('“We have some water and some tea.”', '“We have some water and some tea.” (เรามีน้ำและชา)') },
            { t: 'mc', q: 'What drink does Ben want?', o: ['Tea', 'Milk', 'Water', 'Coffee'], a: 2, why: W('Ben says “Water, please.”', 'เบนพูดว่า “Water, please.” (ขอน้ำ)') },
            { t: 'mc', q: 'What does Ben ask first?', o: ['Do you have any food?', 'Do you have any milk?', 'Do you have any bread?', 'Do you have any tea?'], a: 0, why: W('Ben’s first question is “Do you have any food?”', 'คำถามแรกของเบนคือ “Do you have any food?”') },
            { t: 'tf', q: 'Mia says sorry about the milk.', a: true, why: W('Mia says “Sorry, we do not have any milk.”', 'มีย์พูดว่า “Sorry, we do not have any milk.” (ขอโทษ เราไม่มีนม)') }
          ],
          dictation: ['I have some rice.', 'Do you have any milk?', 'We do not have any bread.', 'I am hungry.']
        },
        reading: {
          title: 'My Breakfast',
          text: 'I am Lisa. I eat breakfast at seven. I eat some bread and an egg. I drink some milk. My brother does not eat eggs. He eats some rice and some fish. He drinks tea. My mother drinks coffee. We do not drink any water at breakfast. We like our breakfast. On Sunday we have some fish and rice for dinner. It is a happy time for the family.',
          textTh: 'ฉันชื่อลิซ่า ฉันกินอาหารเช้าตอนเจ็ดโมง ฉันกินขนมปังและไข่หนึ่งฟอง ฉันดื่มนม พี่/น้องชายของฉันไม่กินไข่ เขากินข้าวและปลา เขาดื่มชา แม่ของฉันดื่มกาแฟ เราไม่ดื่มน้ำตอนอาหารเช้า เราชอบอาหารเช้าของเรา วันอาทิตย์เรากินปลาและข้าวเป็นอาหารเย็น เป็นเวลาที่มีความสุขของครอบครัว',
          gist: 'Lisa and her family eat breakfast at seven. Each person eats and drinks different things.',
          tip: W('Use “some” in positive sentences: I eat some bread. Use “any” in questions and after “not”: Do you have any milk? We do not drink any water.', 'ใช้ “some” ในประโยคบอกเล่า: I eat some bread. ใช้ “any” ในคำถามและหลัง not: Do you have any milk? We do not drink any water.'),
          questions: [
            { t: 'mc', q: 'What time does Lisa eat breakfast?', o: ['At six', 'At seven', 'At eight', 'At nine'], a: 1, why: W('“I eat breakfast at seven.”', '“I eat breakfast at seven.” (ฉันกินอาหารเช้าตอนเจ็ดโมง)') },
            { t: 'mc', q: 'What does Lisa eat?', o: ['Bread and an egg', 'Rice and fish', 'An apple', 'Noodles'], a: 0, why: W('“I eat some bread and an egg.”', '“I eat some bread and an egg.” (ฉันกินขนมปังและไข่)') },
            { t: 'mc', q: 'What does Lisa drink?', o: ['Tea', 'Coffee', 'Milk', 'Water'], a: 2, why: W('“I drink some milk.”', '“I drink some milk.” (ฉันดื่มนม)') },
            { t: 'tf', q: 'Lisa’s brother eats eggs.', a: false, why: W('“My brother does not eat eggs.”', '“My brother does not eat eggs.” (พี่/น้องชายไม่กินไข่)') },
            { t: 'mc', q: 'What does her brother eat?', o: ['Bread', 'Rice and fish', 'Apples', 'Eggs'], a: 1, why: W('“He eats some rice and some fish.”', '“He eats some rice and some fish.” (เขากินข้าวและปลา)') },
            { t: 'tf', q: 'Her brother drinks tea.', a: true, why: W('“He drinks tea.”', '“He drinks tea.” (เขาดื่มชา)') },
            { t: 'mc', q: 'Who drinks coffee?', o: ['Lisa', 'Her brother', 'Her mother', 'Her father'], a: 2, why: W('“My mother drinks coffee.”', '“My mother drinks coffee.” (แม่ของฉันดื่มกาแฟ)') },
            { t: 'tf', q: 'They drink water at breakfast.', a: false, why: W('“We do not drink any water at breakfast.”', '“We do not drink any water at breakfast.” (เราไม่ดื่มน้ำตอนอาหารเช้า)') },
            { t: 'tf', q: 'The family likes breakfast.', a: true, why: W('“We like our breakfast.”', '“We like our breakfast.” (เราชอบอาหารเช้าของเรา)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['We do not drink any water.', 'We do not drink some water.', 'We drink any water.', 'We not drink any water.'], a: 0, why: W('After “do not” we use “any”.', 'หลัง “do not” ใช้ “any”') }
          ]
        },
        writing: {
          fills: [
            { q: 'I have ___ rice.', a: ['some'], why: W('In a positive sentence we use “some”.', 'ในประโยคบอกเล่าใช้ “some”') },
            { q: 'Do you have ___ milk?', a: ['any'], why: W('In a question we use “any”.', 'ในประโยคคำถามใช้ “any”') },
            { q: 'We do not have ___ bread.', a: ['any'], why: W('After “do not” we use “any”.', 'หลัง “do not” ใช้ “any”') },
            { q: 'She eats ___ eggs.', a: ['some'], why: W('This is a positive sentence, so we use “some”.', 'เป็นประโยคบอกเล่า จึงใช้ “some”') },
            { q: 'I am ___. I want food.', a: ['hungry'], why: W('When you want food you are hungry.', 'เมื่ออยากกินอาหาร แปลว่าหิว (hungry)') },
            { q: 'Do you have ___ water?', a: ['any'], why: W('A question with “have” uses “any”.', 'คำถามที่ใช้ “have” ใช้ “any”') },
            { q: 'He drinks ___ tea.', a: ['some'], why: W('A positive sentence uses “some”.', 'ประโยคบอกเล่าใช้ “some”') },
            { q: 'I do ___ have any fish.', a: ['not'], why: W('“Do not” makes the sentence negative.', '“do not” ทำให้เป็นประโยคปฏิเสธ') }
          ],
          orders: [
            { s: 'I have some rice.', th: 'ฉันมีข้าวอยู่บ้าง', why: W('Subject + have + some + food.', 'ประธาน + have + some + อาหาร') },
            { s: 'Do you have any milk?', th: 'คุณมีนมไหม', why: W('Question: Do + you + have + any + food?', 'คำถาม: Do + you + have + any + อาหาร?') },
            { s: 'We do not have any bread.', th: 'เราไม่มีขนมปังเลย', why: W('Negative: do not + have + any.', 'ปฏิเสธ: do not + have + any') },
            { s: 'She drinks some tea.', th: 'เธอดื่มชาอยู่บ้าง', why: W('She + drinks (-s) + some + drink.', 'She + drinks (เติม -s) + some + เครื่องดื่ม') }
          ],
          translate: [
            { th: 'ฉันมีไข่อยู่บ้าง', a: ['I have some eggs'], why: W('ฉันมี = I have, ไข่อยู่บ้าง = some eggs.', 'ฉันมี = I have, ไข่อยู่บ้าง = some eggs') },
            { th: 'คุณมีน้ำไหม', a: ['Do you have any water'], why: W('A question uses “any”: Do you have any water?', 'คำถามใช้ “any”: Do you have any water?') },
            { th: 'เราไม่มีขนมปังเลย', a: ['We do not have any bread', "We don't have any bread"], why: W('Negative: do not have + any.', 'ปฏิเสธ: do not have + any') },
            { th: 'ฉันหิว', a: ['I am hungry', "I'm hungry"], why: W('ฉัน = I, หิว = hungry, with am: I am hungry.', 'ฉัน = I, หิว = hungry ใช้กับ am: I am hungry') }
          ],
          free: {
            prompt: W('Write 3 sentences about food and drinks at home.', 'เขียน 3 ประโยคเกี่ยวกับอาหารและเครื่องดื่มที่บ้านของคุณ'),
            sample: 'I have some rice. We do not have any bread. Do you have any milk?',
            checklist: [
              W('I used some in a positive sentence.', 'ฉันใช้ some ในประโยคบอกเล่า'),
              W('I used any in a question or with not.', 'ฉันใช้ any ในคำถามหรือกับ not'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop or a question mark.', 'ทุกประโยคจบด้วยจุดหรือเครื่องหมายคำถาม')
            ]
          }
        },
        speaking: {
          sentences: ['I am hungry.', 'I have some rice.', 'Do you have any milk?', 'We do not have any bread.', 'Water, please.'],
          question: { q: 'What do you eat for breakfast?', sample: 'I eat some bread and an egg.' }
        }
      },

      /* ================= Unit 7 ================= */
      {
        id: 'a1u7', title: 'My Home', grammar: 'there is / are, in / on / under',
        brief: {
          vocab: {
            goal: W('Learn 12 words for rooms and things in a home.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับห้องและสิ่งของในบ้าน'),
            points: [
              W('Rooms: kitchen (cook), bedroom (sleep), bathroom (wash).', 'ห้อง: kitchen (ห้องครัว ใช้ทำอาหาร), bedroom (ห้องนอน), bathroom (ห้องน้ำ)'),
              W('Things: table, chair, bed, sofa, door, window.', 'สิ่งของ: table, chair, bed, sofa, door, window')
            ]
          },
          listening: {
            goal: W('Understand a person who shows a new house.', 'เข้าใจคนที่พาชมบ้านใหม่'),
            points: [
              W('Listen for “There is …” and “There are …”.', 'ฟังโครงสร้าง “There is …” และ “There are …”'),
              W('Listen for where things are: in, on, under, next to.', 'ฟังตำแหน่งของสิ่งของ: in, on, under, next to')
            ]
          },
          reading: {
            goal: W('Read a short text that describes a room (about 70 words).', 'อ่านบทความสั้นที่บรรยายห้อง (ประมาณ 70 คำ)'),
            points: [
              W('Text structure: (1) which room, (2) things in the room and where they are, (3) what I do there.', 'โครงสร้าง: (1) ห้องไหน (2) สิ่งของในห้องและอยู่ตรงไหน (3) ฉันทำอะไรที่นั่น'),
              W('Picture the room in your mind as you read.', 'ลองนึกภาพห้องในหัวขณะอ่าน')
            ]
          },
          writing: {
            goal: W('Write about where things are with there is / there are and in / on / under.', 'เขียนบอกตำแหน่งสิ่งของด้วย there is / there are และ in / on / under'),
            points: [
              W('There is + one thing: There is a bed in my room.', 'There is + ของ 1 ชิ้น: There is a bed in my room. (มีเตียงหนึ่งหลังในห้องของฉัน)'),
              W('There are + more than one: There are two chairs.', 'There are + ของมากกว่า 1 ชิ้น: There are two chairs. (มีเก้าอี้สองตัว)'),
              W('in = inside · on = on top · under = below: The cat is under the table.', 'in = ข้างใน · on = ข้างบน · under = ข้างใต้: The cat is under the table. (แมวอยู่ใต้โต๊ะ)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Describe your room out loud.', 'พูดบรรยายห้องของคุณ'),
            points: [
              W('Say “there is” as one flow: there-is.', 'พูด “there is” ต่อเนื่องเป็นเสียงเดียว'),
              W('Stress the place word: on, under, in.', 'เน้นเสียงคำบอกตำแหน่ง: on, under, in')
            ]
          }
        },
        vocab: [
          { w: 'house', th: 'บ้าน', en: 'a building where people live', e: '🏠', ex: 'We live in a small house.', exTh: 'เราอยู่ในบ้านหลังเล็ก' },
          { w: 'room', th: 'ห้อง', en: 'a space inside a house', e: '🚪', ex: 'My room is big.', exTh: 'ห้องของฉันใหญ่' },
          { w: 'kitchen', th: 'ห้องครัว', en: 'the room where you cook', e: '🍳', ex: 'There is a table in the kitchen.', exTh: 'มีโต๊ะอยู่ในห้องครัว' },
          { w: 'bedroom', th: 'ห้องนอน', en: 'the room where you sleep', e: '🛏️', ex: 'There is a bed in my bedroom.', exTh: 'มีเตียงอยู่ในห้องนอนของฉัน' },
          { w: 'bathroom', th: 'ห้องน้ำ', en: 'the room where you wash', e: '🚿', ex: 'The bathroom is small.', exTh: 'ห้องน้ำเล็ก' },
          { w: 'table', th: 'โต๊ะ', en: 'a piece of furniture with a flat top', e: '🪑', ex: 'The book is on the table.', exTh: 'หนังสืออยู่บนโต๊ะ' },
          { w: 'chair', th: 'เก้าอี้', en: 'a seat for one person', e: '💺', ex: 'There is a chair at the table.', exTh: 'มีเก้าอี้หนึ่งตัวที่โต๊ะ' },
          { w: 'bed', th: 'เตียง', en: 'the place where you sleep', e: '🛌', ex: 'The cat is on the bed.', exTh: 'แมวอยู่บนเตียง' },
          { w: 'door', th: 'ประตู', en: 'you open it to go in or out', e: '🚪', ex: 'Please open the door.', exTh: 'กรุณาเปิดประตู' },
          { w: 'window', th: 'หน้าต่าง', en: 'you look out through it', e: '🪟', ex: 'There is a window in my room.', exTh: 'มีหน้าต่างอยู่ในห้องของฉัน' },
          { w: 'garden', th: 'สวน', en: 'a place near a house with plants', e: '🌳', ex: 'We have a small garden.', exTh: 'เรามีสวนเล็กๆ' },
          { w: 'sofa', th: 'โซฟา', en: 'a soft seat for two or three people', e: '🛋️', ex: 'The cat is on the sofa.', exTh: 'แมวอยู่บนโซฟา' }
        ],
        listening: {
          title: 'Our New House',
          text: 'Tom: This is our new house, Mia.\nMia: It is nice! What is in the kitchen?\nTom: There is a table and there are four chairs.\nMia: Where is the cat?\nTom: The cat is under the table.\nMia: And your bedroom?\nTom: There is a bed, and there is a window next to the bed. There is a small garden, too.',
          textTh: 'ทอม: นี่คือบ้านใหม่ของเรา มีย์\nมีย์: สวยจัง ในห้องครัวมีอะไรบ้าง\nทอม: มีโต๊ะหนึ่งตัวและมีเก้าอี้สี่ตัว\nมีย์: แมวอยู่ไหน\nทอม: แมวอยู่ใต้โต๊ะ\nมีย์: แล้วห้องนอนของคุณล่ะ\nทอม: มีเตียงหนึ่งหลัง และมีหน้าต่างอยู่ข้างเตียง มีสวนเล็กๆ ด้วย',
          gist: 'Tom shows Mia his new house: the kitchen, the cat, the bedroom and the garden.',
          questions: [
            { t: 'mc', q: 'What is in the kitchen?', o: ['A table and four chairs', 'A bed and a window', 'A sofa and a table', 'A cat and a garden'], a: 0, why: W('“There is a table and there are four chairs.”', '“There is a table and there are four chairs.” (มีโต๊ะหนึ่งตัวและเก้าอี้สี่ตัว)') },
            { t: 'mc', q: 'How many chairs are in the kitchen?', o: ['One', 'Two', 'Three', 'Four'], a: 3, why: W('“There are four chairs.”', '“There are four chairs.” (มีเก้าอี้สี่ตัว)') },
            { t: 'mc', q: 'Where is the cat?', o: ['On the table', 'Under the table', 'In the garden', 'On the bed'], a: 1, why: W('“The cat is under the table.”', '“The cat is under the table.” (แมวอยู่ใต้โต๊ะ)') },
            { t: 'tf', q: 'The cat is on the table.', a: false, why: W('The cat is under the table, not on it.', 'แมวอยู่ใต้โต๊ะ (under) ไม่ใช่บนโต๊ะ (on)') },
            { t: 'tf', q: 'There is a window in the bedroom.', a: true, why: W('“There is a window next to the bed.”', '“There is a window next to the bed.” (มีหน้าต่างข้างเตียง)') },
            { t: 'mc', q: 'Where is the window?', o: ['In the kitchen', 'Next to the bed', 'Under the table', 'In the garden'], a: 1, why: W('“A window next to the bed.”', '“a window next to the bed” (หน้าต่างข้างเตียง)') },
            { t: 'tf', q: 'There is a garden.', a: true, why: W('“There is a small garden, too.”', '“There is a small garden, too.” (มีสวนเล็กๆ ด้วย)') },
            { t: 'tf', q: 'The house is old.', a: false, why: W('Tom says “our new house”. It is new.', 'ทอมพูดว่า “our new house” บ้านหลังนี้เป็นบ้านใหม่') },
            { t: 'mc', q: 'Who shows the house?', o: ['Mia', 'Tom', 'The cat', 'A teacher'], a: 1, why: W('Tom says “This is our new house.” He shows it to Mia.', 'ทอมพูดว่า “This is our new house.” เขาพามีย์ชมบ้าน') },
            { t: 'mc', q: 'What is in the bedroom?', o: ['A table', 'A bed', 'A sofa', 'A cat'], a: 1, why: W('“There is a bed” in the bedroom.', 'ในห้องนอน “There is a bed” (มีเตียง)') }
          ],
          dictation: ['There is a bed in my room.', 'There are two chairs.', 'The cat is under the table.', 'We have a small garden.']
        },
        reading: {
          title: "Anna's Room",
          text: 'This is my room. It is small, but I like it. There is a bed next to the window. There is a table in the room, and there is a chair at the table. There are two books on the table. My cat is under the bed. There is a small sofa next to the door. I read on the sofa every evening.',
          textTh: 'นี่คือห้องของฉัน ห้องเล็ก แต่ฉันชอบ มีเตียงอยู่ข้างหน้าต่าง มีโต๊ะในห้อง และมีเก้าอี้ตัวหนึ่งที่โต๊ะ มีหนังสือสองเล่มบนโต๊ะ แมวของฉันอยู่ใต้เตียง มีโซฟาเล็กๆ อยู่ข้างประตู ฉันอ่านหนังสือบนโซฟาทุกเย็น',
          gist: 'Anna describes her small room: the bed, the table, the books, the cat and the sofa.',
          tip: W('Use “There is” for one thing and “There are” for two or more. Example: There is a bed. There are two books. Place words: in, on, under, next to.', 'ใช้ “There is” กับของชิ้นเดียว และ “There are” กับของตั้งแต่สองชิ้นขึ้นไป เช่น There is a bed. There are two books. คำบอกตำแหน่ง: in, on, under, next to'),
          questions: [
            { t: 'tf', q: 'The room is big.', a: false, why: W('“It is small, but I like it.”', '“It is small, but I like it.” (ห้องเล็ก แต่ฉันชอบ)') },
            { t: 'mc', q: 'What is next to the window?', o: ['A bed', 'A sofa', 'A table', 'A door'], a: 0, why: W('“There is a bed next to the window.”', '“There is a bed next to the window.” (มีเตียงอยู่ข้างหน้าต่าง)') },
            { t: 'mc', q: 'Where is the chair?', o: ['At the table', 'Under the bed', 'In the garden', 'Next to the door'], a: 0, why: W('“There is a chair at the table.”', '“There is a chair at the table.” (มีเก้าอี้ที่โต๊ะ)') },
            { t: 'mc', q: 'How many books are on the table?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('“There are two books on the table.”', '“There are two books on the table.” (มีหนังสือสองเล่มบนโต๊ะ)') },
            { t: 'tf', q: 'The cat is on the bed.', a: false, why: W('“My cat is under the bed.” Under is not on.', '“My cat is under the bed.” under (ใต้) ไม่ใช่ on (บน)') },
            { t: 'mc', q: 'Where is the cat?', o: ['On the table', 'Under the bed', 'On the sofa', 'In the kitchen'], a: 1, why: W('“My cat is under the bed.”', '“My cat is under the bed.” (แมวอยู่ใต้เตียง)') },
            { t: 'mc', q: 'What is next to the door?', o: ['A small sofa', 'A big bed', 'A table', 'A window'], a: 0, why: W('“There is a small sofa next to the door.”', '“There is a small sofa next to the door.” (มีโซฟาเล็กๆ อยู่ข้างประตู)') },
            { t: 'tf', q: 'Anna reads on the sofa.', a: true, why: W('“I read on the sofa every evening.”', '“I read on the sofa every evening.” (ฉันอ่านหนังสือบนโซฟาทุกเย็น)') },
            { t: 'tf', q: 'There is a sofa in the garden.', a: false, why: W('The sofa is next to the door in the room. The text does not talk about a garden.', 'โซฟาอยู่ข้างประตูในห้อง ข้อความไม่ได้พูดถึงสวนเลย') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['There are two books on the table.', 'There is two books on the table.', 'There are a book on the table.', 'There two books on the table.'], a: 0, why: W('“Two books” is more than one, so we use “There are”.', '“two books” มากกว่าหนึ่ง จึงใช้ “There are”') }
          ]
        },
        writing: {
          fills: [
            { q: 'There ___ a bed in my room.', a: ['is'], why: W('One bed = “There is”.', 'เตียงหนึ่งหลัง = “There is”') },
            { q: 'There ___ two chairs.', a: ['are'], why: W('Two chairs = “There are”.', 'เก้าอี้สองตัว = “There are”') },
            { q: 'The cat is ___ the table. (below)', a: ['under'], why: W('“Under” means below.', '“under” แปลว่า ข้างใต้') },
            { q: 'The book is ___ the table. (on top)', a: ['on'], why: W('“On” means on top of something.', '“on” แปลว่า ข้างบน') },
            { q: 'There is a table ___ the kitchen.', a: ['in'], why: W('“In” means inside a place.', '“in” แปลว่า ข้างใน') },
            { q: 'I sleep in my ___.', a: ['bedroom'], why: W('We sleep in the bedroom.', 'เรานอนในห้องนอน (bedroom)') },
            { q: 'There ___ a window in the room.', a: ['is'], why: W('One window = “There is”.', 'หน้าต่างหนึ่งบาน = “There is”') },
            { q: 'There are two ___ in the kitchen. (a place to sit)', a: ['chairs'], why: W('A seat for one person is a chair. Two = chairs.', 'ที่นั่งสำหรับหนึ่งคนคือ chair สองตัว = chairs') }
          ],
          orders: [
            { s: 'There is a bed in my room.', th: 'มีเตียงหนึ่งหลังในห้องของฉัน', why: W('There is + a + thing + in + place.', 'There is + a + ของ + in + สถานที่') },
            { s: 'There are two chairs.', th: 'มีเก้าอี้สองตัว', why: W('There are + number + plural noun.', 'There are + จำนวน + คำนามพหูพจน์') },
            { s: 'The cat is under the table.', th: 'แมวอยู่ใต้โต๊ะ', why: W('Subject + is + under + the + thing.', 'ประธาน + is + under + the + ของ') },
            { s: 'The book is on the sofa.', th: 'หนังสืออยู่บนโซฟา', why: W('Subject + is + on + the + thing.', 'ประธาน + is + on + the + ของ') }
          ],
          translate: [
            { th: 'มีโต๊ะในห้องครัว', a: ['There is a table in the kitchen'], why: W('มี = there is (one thing), ในห้องครัว = in the kitchen.', 'มี = there is (ของชิ้นเดียว), ในห้องครัว = in the kitchen') },
            { th: 'มีเก้าอี้สองตัว', a: ['There are two chairs'], why: W('Two chairs → There are.', 'เก้าอี้สองตัว → There are') },
            { th: 'แมวอยู่ใต้เตียง', a: ['The cat is under the bed'], why: W('อยู่ใต้ = is under.', 'อยู่ใต้ = is under') },
            { th: 'หนังสืออยู่บนโต๊ะ', a: ['The book is on the table'], why: W('อยู่บน = is on.', 'อยู่บน = is on') }
          ],
          free: {
            prompt: W('Write 3 sentences about your room. Say what is in it and where.', 'เขียน 3 ประโยคเกี่ยวกับห้องของคุณ บอกว่ามีอะไรและอยู่ตรงไหน'),
            sample: 'There is a bed in my room. There are two books on the table. My cat is under the bed.',
            checklist: [
              W('I used there is or there are.', 'ฉันใช้ there is หรือ there are'),
              W('I used in, on or under.', 'ฉันใช้ in, on หรือ under'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['This is my house.', 'There is a bed in my room.', 'There are two chairs.', 'The cat is under the table.', 'The book is on the sofa.'],
          question: { q: 'What is in your room?', sample: 'There is a bed and a table.' }
        }
      },

      /* ================= Unit 8 ================= */
      {
        id: 'a1u8', title: 'Shopping & Prices', grammar: 'this / that, How much',
        brief: {
          vocab: {
            goal: W('Learn 12 words for shopping and money.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับการซื้อของและเงิน'),
            points: [
              W('Money words: money, price, pay, dollar.', 'คำเกี่ยวกับเงิน: money (เงิน), price (ราคา), pay (จ่าย), dollar (ดอลลาร์)'),
              W('cheap = low price · expensive = high price.', 'cheap = ราคาถูก · expensive = ราคาแพง')
            ]
          },
          listening: {
            goal: W('Understand a short talk between a customer and a seller.', 'เข้าใจบทสนทนาสั้นๆ ระหว่างลูกค้ากับคนขายของ'),
            points: [
              W('Listen for the numbers: they are the prices.', 'ฟังตัวเลข: เป็นราคาของสินค้า'),
              W('Listen for “cheap” and “expensive”.', 'ฟังคำว่า “cheap” และ “expensive”')
            ]
          },
          reading: {
            goal: W('Read a short text about buying a bag (about 70 words).', 'อ่านบทความสั้นเกี่ยวกับการซื้อกระเป๋า (ประมาณ 70 คำ)'),
            points: [
              W('Text structure: (1) where, (2) the first price, (3) the second price, (4) what she buys.', 'โครงสร้าง: (1) อยู่ที่ไหน (2) ราคาแรก (3) ราคาที่สอง (4) สิ่งที่ซื้อ'),
              W('Compare the prices: which is cheap and which is expensive?', 'เปรียบเทียบราคา: อันไหนถูก อันไหนแพง')
            ]
          },
          writing: {
            goal: W('Write about prices with this / that and How much.', 'เขียนเรื่องราคาด้วย this / that และ How much'),
            points: [
              W('this = near me: This shirt is cheap.', 'this = สิ่งที่อยู่ใกล้ฉัน: This shirt is cheap. (เสื้อตัวนี้ราคาถูก)'),
              W('that = far from me: That bag is expensive.', 'that = สิ่งที่อยู่ไกลฉัน: That bag is expensive. (กระเป๋าใบนั้นแพง)'),
              W('Ask the price: How much is this shirt? Answer: It is fifty dollars.', 'ถามราคา: How much is this shirt? ตอบ: It is fifty dollars. (ห้าสิบดอลลาร์)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Ask about prices and say what you want to buy.', 'ถามราคาและบอกสิ่งที่อยากซื้อ'),
            points: [
              W('Say numbers clearly: thirty (30) and thirteen (13) sound different.', 'ออกเสียงตัวเลขให้ชัด: thirty (30) กับ thirteen (13) ฟังต่างกัน'),
              W('Be polite: Can I have …, please?', 'พูดสุภาพ: Can I have …, please?')
            ]
          }
        },
        vocab: [
          { w: 'shop', th: 'ร้านค้า', en: 'a place where you buy things', e: '🏪', ex: 'I go to the shop with my mother.', exTh: 'ฉันไปร้านกับแม่' },
          { w: 'buy', th: 'ซื้อ', en: 'to give money and get something', e: '🛒', ex: 'I want to buy a bag.', exTh: 'ฉันอยากซื้อกระเป๋า' },
          { w: 'money', th: 'เงิน', en: 'you use it to buy things', e: '💵', ex: 'I have some money.', exTh: 'ฉันมีเงินอยู่บ้าง' },
          { w: 'price', th: 'ราคา', en: 'how much something costs', e: '🏷️', ex: 'What is the price?', exTh: 'ราคาเท่าไหร่' },
          { w: 'cheap', th: 'ถูก ราคาถูก', en: 'not expensive; low price', e: '👍', ex: 'This shirt is cheap.', exTh: 'เสื้อตัวนี้ราคาถูก' },
          { w: 'expensive', th: 'แพง ราคาแพง', en: 'with a high price', e: '💎', ex: 'That bag is very expensive.', exTh: 'กระเป๋าใบนั้นแพงมาก' },
          { w: 'bag', th: 'กระเป๋า ถุง', en: 'you carry things in it', e: '👜', ex: 'This bag is nice.', exTh: 'กระเป๋าใบนี้สวย' },
          { w: 'shirt', th: 'เสื้อเชิ้ต เสื้อ', en: 'clothes for the top of your body', e: '👕', ex: 'I want a new shirt.', exTh: 'ฉันอยากได้เสื้อตัวใหม่' },
          { w: 'shoes', th: 'รองเท้า', en: 'you wear them on your feet', e: '👟', ex: 'My shoes are old.', exTh: 'รองเท้าของฉันเก่าแล้ว' },
          { w: 'dollar', th: 'ดอลลาร์', en: 'money used in the USA and many countries', e: '💵', ex: 'This apple is one dollar.', exTh: 'แอปเปิลลูกนี้ราคาหนึ่งดอลลาร์' },
          { w: 'pay', th: 'จ่าย จ่ายเงิน', en: 'to give money for something', e: '💳', ex: 'I pay fifty dollars.', exTh: 'ฉันจ่ายห้าสิบดอลลาร์' },
          { w: 'want', th: 'ต้องการ อยากได้', en: 'to wish to have something', e: '🙋', ex: 'I want a new bag.', exTh: 'ฉันอยากได้กระเป๋าใบใหม่' }
        ],
        listening: {
          title: 'At the Shop',
          text: 'Mrs. Lee: Hello. Can I help you?\nTom: Yes, please. How much is this shirt?\nMrs. Lee: It is thirty dollars.\nTom: That is cheap! And how much are those shoes?\nMrs. Lee: They are ninety dollars.\nTom: Hmm, that is expensive. I want the shirt, please.\nMrs. Lee: OK. Thirty dollars.\nTom: Here you are. Thank you.',
          textTh: 'คุณลี: สวัสดีค่ะ ให้ช่วยอะไรไหมคะ\nทอม: ครับ เสื้อตัวนี้ราคาเท่าไหร่\nคุณลี: สามสิบดอลลาร์ค่ะ\nทอม: ถูกจัง แล้วรองเท้าคู่นั้นราคาเท่าไหร่\nคุณลี: เก้าสิบดอลลาร์ค่ะ\nทอม: อืม แพงนะ ผมเอาเสื้อครับ\nคุณลี: ได้ค่ะ สามสิบดอลลาร์\nทอม: นี่ครับ ขอบคุณ',
          gist: 'Tom asks about a shirt and some shoes at a shop. The shirt is cheap, so he buys the shirt.',
          questions: [
            { t: 'mc', q: 'How much is the shirt?', o: ['Thirteen dollars', 'Thirty dollars', 'Fifty dollars', 'Ninety dollars'], a: 1, why: W('“It is thirty dollars.”', '“It is thirty dollars.” (สามสิบดอลลาร์)') },
            { t: 'mc', q: 'How much are the shoes?', o: ['Nineteen dollars', 'Thirty dollars', 'Ninety dollars', 'Fifty dollars'], a: 2, why: W('“They are ninety dollars.”', '“They are ninety dollars.” (เก้าสิบดอลลาร์)') },
            { t: 'mc', q: 'What does Tom buy?', o: ['The shoes', 'The shirt', 'A bag', 'Nothing'], a: 1, why: W('Tom says “I want the shirt, please.”', 'ทอมพูดว่า “I want the shirt, please.” (ผมเอาเสื้อ)') },
            { t: 'tf', q: 'The shoes are cheap.', a: false, why: W('Tom says the shoes are expensive.', 'ทอมบอกว่ารองเท้าราคาแพง (expensive)') },
            { t: 'tf', q: 'Tom says the shirt is cheap.', a: true, why: W('“That is cheap!” about the shirt.', 'ทอมพูดว่า “That is cheap!” เกี่ยวกับเสื้อ') },
            { t: 'mc', q: 'What does Mrs. Lee say first?', o: ['Can I help you?', 'Thank you.', 'How much?', 'Goodbye.'], a: 0, why: W('Her first sentence is “Hello. Can I help you?”', 'ประโยคแรกของเธอคือ “Hello. Can I help you?”') },
            { t: 'tf', q: 'Tom buys the shoes.', a: false, why: W('Tom buys the shirt, not the shoes.', 'ทอมซื้อเสื้อ ไม่ใช่รองเท้า') },
            { t: 'mc', q: 'What does Tom say at the end?', o: ['Thank you.', 'Sorry.', 'Goodbye.', 'No, thanks.'], a: 0, why: W('“Here you are. Thank you.”', '“Here you are. Thank you.” (นี่ครับ ขอบคุณ)') },
            { t: 'mc', q: 'Where are they?', o: ['At a shop', 'At a hospital', 'At a farm', 'At home'], a: 0, why: W('Tom asks for prices and buys a shirt. This happens in a shop.', 'ทอมถามราคาและซื้อเสื้อ เหตุการณ์นี้เกิดที่ร้านค้า') },
            { t: 'tf', q: 'Tom pays thirty dollars.', a: true, why: W('Mrs. Lee says “Thirty dollars.” and Tom pays.', 'คุณลีบอกว่า “Thirty dollars.” แล้วทอมจ่ายเงิน') }
          ],
          dictation: ['How much is this shirt?', 'That bag is expensive.', 'It is fifty dollars.', 'I want to buy shoes.']
        },
        reading: {
          title: 'A New Bag',
          text: 'Mia is at the shop. She wants a bag. She asks, “How much is this bag?” The price is eighty dollars. That is expensive. She looks at that bag. It is fifty dollars. It is cheap, and it is nice. Mia pays fifty dollars. She has some money for a shirt, too. She buys a shirt for twenty dollars. Mia is happy.',
          textTh: 'มีย์อยู่ที่ร้านค้า เธออยากได้กระเป๋า เธอถามว่า “กระเป๋าใบนี้ราคาเท่าไหร่” ราคาแปดสิบดอลลาร์ แพงจัง เธอมองกระเป๋าใบนั้น ราคาห้าสิบดอลลาร์ ถูก และสวยด้วย มีย์จ่ายห้าสิบดอลลาร์ เธอมีเงินเหลือซื้อเสื้อด้วย เธอซื้อเสื้อราคายี่สิบดอลลาร์ มีย์มีความสุข',
          gist: 'Mia wants a bag. The first bag is expensive, so she buys a cheaper bag and a shirt.',
          tip: W('this = near me, that = far from me. Ask the price with “How much”: How much is this bag? It is fifty dollars.', 'this = ใกล้ฉัน, that = ไกลฉัน ถามราคาด้วย “How much”: How much is this bag? (กระเป๋าใบนี้เท่าไหร่) It is fifty dollars. (ห้าสิบดอลลาร์)'),
          questions: [
            { t: 'mc', q: 'Where is Mia?', o: ['At a shop', 'At school', 'At home', 'At a farm'], a: 0, why: W('“Mia is at the shop.”', '“Mia is at the shop.” (มีย์อยู่ที่ร้านค้า)') },
            { t: 'mc', q: 'What does Mia want?', o: ['A shirt', 'Shoes', 'A bag', 'A hat'], a: 2, why: W('“She wants a bag.”', '“She wants a bag.” (เธออยากได้กระเป๋า)') },
            { t: 'mc', q: 'How much is the first bag?', o: ['Fifty dollars', 'Eighty dollars', 'Twenty dollars', 'Ninety dollars'], a: 1, why: W('“The price is eighty dollars.”', '“The price is eighty dollars.” (ราคาแปดสิบดอลลาร์)') },
            { t: 'tf', q: 'The first bag is cheap.', a: false, why: W('Mia says “That is expensive.”', 'มีย์พูดว่า “That is expensive.” (แพงจัง)') },
            { t: 'mc', q: 'How much is the second bag?', o: ['Fifty dollars', 'Eighty dollars', 'Twenty dollars', 'Thirty dollars'], a: 0, why: W('“It is fifty dollars.”', '“It is fifty dollars.” (ห้าสิบดอลลาร์)') },
            { t: 'tf', q: 'Mia buys the second bag.', a: true, why: W('“Mia pays fifty dollars.” That is the price of the second bag.', '“Mia pays fifty dollars.” ซึ่งเป็นราคาของกระเป๋าใบที่สอง') },
            { t: 'mc', q: 'How much is the shirt?', o: ['Fifty dollars', 'Thirty dollars', 'Twenty dollars', 'Eighty dollars'], a: 2, why: W('“She buys a shirt for twenty dollars.”', '“She buys a shirt for twenty dollars.” (เธอซื้อเสื้อราคายี่สิบดอลลาร์)') },
            { t: 'tf', q: 'Mia has no money for a shirt.', a: false, why: W('“She has some money for a shirt, too.”', '“She has some money for a shirt, too.” (เธอมีเงินพอซื้อเสื้อด้วย)') },
            { t: 'mc', q: 'How is Mia at the end?', o: ['Sad', 'Happy', 'Hungry', 'Tired'], a: 1, why: W('The last sentence: “Mia is happy.”', 'ประโยคสุดท้าย: “Mia is happy.” (มีย์มีความสุข)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['This bag is expensive.', 'This bag are expensive.', 'This bags is expensive.', 'This bag expensive.'], a: 0, why: W('One bag → “this bag is”. We need “is”.', 'กระเป๋าใบเดียว → “this bag is” ต้องมี “is”') }
          ]
        },
        writing: {
          fills: [
            { q: '___ much is this shirt?', a: ['how'], why: W('To ask the price we say “How much …?”', 'ถามราคาใช้ “How much …?”') },
            { q: 'How ___ is that bag?', a: ['much'], why: W('“How much” asks the price.', '“How much” ใช้ถามราคา') },
            { q: '___ is my bag. (near me)', a: ['this'], why: W('“This” is for things near me.', '“this” ใช้กับสิ่งที่อยู่ใกล้ฉัน') },
            { q: '___ is your bag. (far from me)', a: ['that'], why: W('“That” is for things far from me.', '“that” ใช้กับสิ่งที่อยู่ไกลฉัน') },
            { q: 'It is fifty ___.', a: ['dollars'], why: W('After a number we say “dollars”.', 'หลังตัวเลข เราใช้ “dollars” (ดอลลาร์)') },
            { q: 'I ___ a new bag. (I would like)', a: ['want'], why: W('“I want …” says what you would like to have.', '“I want …” ใช้บอกสิ่งที่อยากได้') },
            { q: 'This shirt is not expensive. It is ___.', a: ['cheap'], why: W('Not expensive = cheap.', 'ไม่แพง = ถูก (cheap)') },
            { q: 'I ___ fifty dollars for the shirt.', a: ['pay'], why: W('You pay money for something.', 'เรา pay (จ่าย) เงินเพื่อซื้อของ') }
          ],
          orders: [
            { s: 'How much is this shirt?', th: 'เสื้อตัวนี้ราคาเท่าไหร่', why: W('How + much + is + this + thing?', 'How + much + is + this + ของ?') },
            { s: 'That bag is expensive.', th: 'กระเป๋าใบนั้นแพง', why: W('That + thing + is + adjective.', 'That + ของ + is + คำคุณศัพท์') },
            { s: 'I want to buy a shirt.', th: 'ฉันอยากซื้อเสื้อ', why: W('I + want + to + buy + thing.', 'I + want + to + buy + ของ') },
            { s: 'It is fifty dollars.', th: 'มันราคาห้าสิบดอลลาร์', why: W('It + is + number + dollars.', 'It + is + ตัวเลข + dollars') }
          ],
          translate: [
            { th: 'เสื้อตัวนี้ราคาเท่าไหร่', a: ['How much is this shirt'], why: W('ราคาเท่าไหร่ = How much; ตัวนี้ = this.', 'ราคาเท่าไหร่ = How much; ตัวนี้ = this') },
            { th: 'กระเป๋าใบนั้นแพง', a: ['That bag is expensive'], why: W('ใบนั้น = that, แพง = expensive.', 'ใบนั้น = that, แพง = expensive') },
            { th: 'ฉันอยากซื้อรองเท้า', a: ['I want to buy shoes', 'I want to buy some shoes'], why: W('อยาก = want, ซื้อ = to buy, รองเท้า = shoes.', 'อยาก = want, ซื้อ = to buy, รองเท้า = shoes') },
            { th: 'มันราคาห้าสิบดอลลาร์', a: ['It is fifty dollars', "It's fifty dollars"], why: W('มัน = it, ห้าสิบ = fifty.', 'มัน = it, ห้าสิบ = fifty') }
          ],
          free: {
            prompt: W('Write 3 sentences about shopping. Use this or that, and a price.', 'เขียน 3 ประโยคเกี่ยวกับการซื้อของ โดยใช้ this หรือ that และบอกราคา'),
            sample: 'This shirt is cheap. That bag is expensive. It is fifty dollars.',
            checklist: [
              W('I used this or that.', 'ฉันใช้ this หรือ that'),
              W('I wrote a price with dollars.', 'ฉันเขียนราคาพร้อมคำว่า dollars'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop or a question mark.', 'ทุกประโยคจบด้วยจุดหรือเครื่องหมายคำถาม')
            ]
          }
        },
        speaking: {
          sentences: ['How much is this shirt?', 'That bag is expensive.', 'This is cheap.', 'I want to buy shoes.', 'It is fifty dollars.'],
          question: { q: 'What do you want to buy?', sample: 'I want to buy a bag.' }
        }
      },

      /* ================= Unit 9 ================= */
      {
        id: 'a1u9', title: 'Free Time', grammar: 'like + -ing, always / never',
        brief: {
          vocab: {
            goal: W('Learn 12 words for hobbies and how often we do things.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับงานอดิเรกและความถี่ในการทำสิ่งต่างๆ'),
            points: [
              W('A hobby is what you like to do in your free time.', 'hobby คือสิ่งที่เราชอบทำในเวลาว่าง'),
              W('How often: always (every time) → sometimes → never (not at all).', 'บ่อยแค่ไหน: always (ทุกครั้ง) → sometimes (บางครั้ง) → never (ไม่เคย)')
            ]
          },
          listening: {
            goal: W('Understand two people talking about their free time.', 'เข้าใจบทสนทนาของสองคนที่พูดเรื่องเวลาว่าง'),
            points: [
              W('Listen for what each person likes and does not like.', 'ฟังว่าแต่ละคนชอบและไม่ชอบอะไร'),
              W('Listen for always, sometimes and never.', 'ฟังคำว่า always, sometimes และ never')
            ]
          },
          reading: {
            goal: W('Read a short text about hobbies (about 75 words).', 'อ่านบทความสั้นเกี่ยวกับงานอดิเรก (ประมาณ 75 คำ)'),
            points: [
              W('Text structure: (1) who, (2) hobbies he likes, (3) what he does not like, (4) ending.', 'โครงสร้าง: (1) เป็นใคร (2) งานอดิเรกที่ชอบ (3) สิ่งที่ไม่ชอบ (4) ประโยคปิด'),
              W('Look for “like + -ing” and for how often.', 'หา “like + -ing” และคำบอกความถี่')
            ]
          },
          writing: {
            goal: W('Write about hobbies with like + -ing and always / sometimes / never.', 'เขียนเรื่องงานอดิเรกด้วย like + -ing และ always / sometimes / never'),
            points: [
              W('like + verb-ing: I like playing football. She likes reading.', 'like + กริยา-ing: I like playing football. (ฉันชอบเล่นฟุตบอล) She likes reading. (เธอชอบอ่านหนังสือ)'),
              W('always / sometimes / never go before the verb: I always read at night.', 'always / sometimes / never อยู่หน้ากริยา: I always read at night. (ฉันอ่านหนังสือตอนกลางคืนเสมอ)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about your hobbies and how often you do them.', 'พูดเรื่องงานอดิเรกและความถี่ที่คุณทำ'),
            points: [
              W('Say the -ing ending clearly: playing, reading.', 'ออกเสียงท้าย -ing ให้ชัด: playing, reading'),
              W('Stress the frequency word: I ALWAYS read.', 'เน้นคำบอกความถี่: I ALWAYS read.')
            ]
          }
        },
        vocab: [
          { w: 'hobby', th: 'งานอดิเรก', en: 'something you like to do in your free time', e: '🎯', ex: 'My hobby is reading.', exTh: 'งานอดิเรกของฉันคือการอ่านหนังสือ' },
          { w: 'music', th: 'ดนตรี เพลง', en: 'sounds of songs and instruments', e: '🎵', ex: 'I like music.', exTh: 'ฉันชอบดนตรี' },
          { w: 'movie', th: 'ภาพยนตร์', en: 'a story you watch on a screen', e: '🎬', ex: 'I like this movie.', exTh: 'ฉันชอบภาพยนตร์เรื่องนี้' },
          { w: 'read', th: 'อ่าน', en: 'to look at words and understand them', e: '📖', ex: 'I read a book every night.', exTh: 'ฉันอ่านหนังสือทุกคืน' },
          { w: 'swim', th: 'ว่ายน้ำ', en: 'to move in water', e: '🏊', ex: 'I swim on Sunday.', exTh: 'ฉันว่ายน้ำวันอาทิตย์' },
          { w: 'play', th: 'เล่น', en: 'to do a game or sport for fun', e: '🎮', ex: 'We play in the garden.', exTh: 'เราเล่นกันในสวน' },
          { w: 'football', th: 'ฟุตบอล', en: 'a game with a ball and two teams', e: '⚽', ex: 'I play football with my friends.', exTh: 'ฉันเล่นฟุตบอลกับเพื่อนๆ' },
          { w: 'dance', th: 'เต้นรำ เต้น', en: 'to move your body to music', e: '💃', ex: 'We dance at the party.', exTh: 'เราเต้นรำในงานปาร์ตี้' },
          { w: 'walk', th: 'เดิน', en: 'to go on foot', e: '🚶', ex: 'I walk in the park.', exTh: 'ฉันเดินในสวนสาธารณะ' },
          { w: 'always', th: 'เสมอ ทุกครั้ง', en: 'every time', e: '♾️', ex: 'I always read at night.', exTh: 'ฉันอ่านหนังสือตอนกลางคืนเสมอ' },
          { w: 'sometimes', th: 'บางครั้ง', en: 'not every time, but a few times', e: '🌗', ex: 'I sometimes play football.', exTh: 'บางครั้งฉันเล่นฟุตบอล' },
          { w: 'never', th: 'ไม่เคย', en: 'not at any time', e: '🚫', ex: 'I never eat fish.', exTh: 'ฉันไม่เคยกินปลา' }
        ],
        listening: {
          title: 'Free Time',
          text: 'Anna: What do you do in your free time, Ben?\nBen: I like playing football. I always play on Sunday.\nAnna: Do you like swimming?\nBen: No, I never swim. I do not like water. But I sometimes walk in the park.\nAnna: I like reading and listening to music.\nBen: Do you always read at night?\nAnna: Yes, I always read before I sleep.',
          textTh: 'แอนนา: เบน คุณทำอะไรในเวลาว่าง\nเบน: ฉันชอบเล่นฟุตบอล ฉันเล่นทุกวันอาทิตย์เสมอ\nแอนนา: คุณชอบว่ายน้ำไหม\nเบน: ไม่ ฉันไม่เคยว่ายน้ำ ฉันไม่ชอบน้ำ แต่บางครั้งฉันเดินเล่นในสวนสาธารณะ\nแอนนา: ฉันชอบอ่านหนังสือและฟังเพลง\nเบน: คุณอ่านหนังสือตอนกลางคืนเสมอไหม\nแอนนา: ใช่ ฉันอ่านเสมอก่อนนอน',
          gist: 'Ben likes playing football and never swims. Anna likes reading and music.',
          questions: [
            { t: 'mc', q: 'What does Ben like?', o: ['Playing football', 'Swimming', 'Dancing', 'Cooking'], a: 0, why: W('“I like playing football.”', '“I like playing football.” (ฉันชอบเล่นฟุตบอล)') },
            { t: 'mc', q: 'When does Ben always play football?', o: ['On Monday', 'On Saturday', 'On Sunday', 'On Friday'], a: 2, why: W('“I always play on Sunday.”', '“I always play on Sunday.” (ฉันเล่นทุกวันอาทิตย์เสมอ)') },
            { t: 'tf', q: 'Ben likes swimming.', a: false, why: W('“No, I never swim. I do not like water.”', '“No, I never swim. I do not like water.” (ไม่ ฉันไม่เคยว่ายน้ำ ฉันไม่ชอบน้ำ)') },
            { t: 'tf', q: 'Ben sometimes walks in the park.', a: true, why: W('“I sometimes walk in the park.”', '“I sometimes walk in the park.” (บางครั้งฉันเดินในสวนสาธารณะ)') },
            { t: 'mc', q: 'What does Anna like?', o: ['Football and swimming', 'Reading and music', 'Dancing and movies', 'Walking and cooking'], a: 1, why: W('“I like reading and listening to music.”', '“I like reading and listening to music.” (ฉันชอบอ่านหนังสือและฟังเพลง)') },
            { t: 'mc', q: 'When does Anna always read?', o: ['In the morning', 'At lunch', 'At night', 'On Sunday'], a: 2, why: W('“I always read before I sleep.” She reads at night.', '“I always read before I sleep.” เธออ่านตอนกลางคืนก่อนนอน') },
            { t: 'tf', q: 'Anna never reads.', a: false, why: W('Anna always reads at night.', 'แอนนาอ่านหนังสือตอนกลางคืนเสมอ') },
            { t: 'tf', q: 'Ben always swims on Sunday.', a: false, why: W('Ben always plays football on Sunday. He never swims.', 'เบนเล่นฟุตบอลทุกวันอาทิตย์ เขาไม่เคยว่ายน้ำ') },
            { t: 'mc', q: 'Why does Ben never swim?', o: ['He does not like water.', 'He is tired.', 'He has no time.', 'He is hungry.'], a: 0, why: W('“I do not like water.”', '“I do not like water.” (ฉันไม่ชอบน้ำ)') },
            { t: 'mc', q: 'What does Anna ask first?', o: ['What do you do in your free time?', 'Do you like swimming?', 'Do you always read?', 'Where is the park?'], a: 0, why: W('Her first question is “What do you do in your free time, Ben?”', 'คำถามแรกของแอนนาคือ “What do you do in your free time, Ben?”') }
          ],
          dictation: ['I like playing football.', 'She always reads at night.', 'I never eat fish.', 'We sometimes walk in the park.']
        },
        reading: {
          title: "Tom's Hobbies",
          text: 'My name is Tom. I have three hobbies. I like playing football. I always play with my friends on Saturday. I also like listening to music. I listen to music every evening. I do not like dancing. I never dance. I sometimes read a book on Sunday. My friends like football, too. I like my free time. It is a happy time for me.',
          textTh: 'ฉันชื่อทอม ฉันมีงานอดิเรกสามอย่าง ฉันชอบเล่นฟุตบอล ฉันเล่นกับเพื่อนทุกวันเสาร์เสมอ ฉันยังชอบฟังเพลงด้วย ฉันฟังเพลงทุกเย็น ฉันไม่ชอบเต้นรำ ฉันไม่เคยเต้น บางครั้งฉันอ่านหนังสือวันอาทิตย์ เพื่อนๆ ของฉันก็ชอบฟุตบอลเหมือนกัน ฉันชอบเวลาว่างของฉัน เป็นเวลาที่มีความสุขสำหรับฉัน',
          gist: 'Tom likes football and music. He never dances and sometimes reads a book.',
          tip: W('like + verb-ing: I like playing football. always, sometimes and never go before the verb: I always play. I never dance.', 'like + กริยา-ing: I like playing football. always, sometimes และ never อยู่หน้ากริยา: I always play. (ฉันเล่นเสมอ) I never dance. (ฉันไม่เคยเต้น)'),
          questions: [
            { t: 'mc', q: 'How many hobbies does Tom have?', o: ['One', 'Two', 'Three', 'Four'], a: 2, why: W('“I have three hobbies.”', '“I have three hobbies.” (ฉันมีงานอดิเรกสามอย่าง)') },
            { t: 'mc', q: 'What does Tom like playing?', o: ['Football', 'Music', 'Games', 'Tennis'], a: 0, why: W('“I like playing football.”', '“I like playing football.” (ฉันชอบเล่นฟุตบอล)') },
            { t: 'mc', q: 'When does Tom always play football?', o: ['On Friday', 'On Saturday', 'On Sunday', 'On Monday'], a: 1, why: W('“I always play with my friends on Saturday.”', '“I always play with my friends on Saturday.” (ฉันเล่นกับเพื่อนทุกวันเสาร์เสมอ)') },
            { t: 'tf', q: 'Tom listens to music every evening.', a: true, why: W('“I listen to music every evening.”', '“I listen to music every evening.” (ฉันฟังเพลงทุกเย็น)') },
            { t: 'tf', q: 'Tom likes dancing.', a: false, why: W('“I do not like dancing.”', '“I do not like dancing.” (ฉันไม่ชอบเต้นรำ)') },
            { t: 'tf', q: 'Tom sometimes dances.', a: false, why: W('“I never dance.” Never means not at all.', '“I never dance.” never แปลว่า ไม่เคยเลย') },
            { t: 'mc', q: 'When does Tom sometimes read a book?', o: ['On Saturday', 'On Sunday', 'Every night', 'At lunch'], a: 1, why: W('“I sometimes read a book on Sunday.”', '“I sometimes read a book on Sunday.” (บางครั้งฉันอ่านหนังสือวันอาทิตย์)') },
            { t: 'mc', q: 'Who does Tom play football with?', o: ['His friends', 'His teacher', 'His father', 'His sister'], a: 0, why: W('“with my friends on Saturday.”', '“with my friends on Saturday” (กับเพื่อนๆ วันเสาร์)') },
            { t: 'tf', q: 'Tom likes his free time.', a: true, why: W('“I like my free time.”', '“I like my free time.” (ฉันชอบเวลาว่างของฉัน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['I like playing football.', 'I like play football.', 'I likes playing football.', 'I playing football like.'], a: 0, why: W('After “like” we use verb + -ing. With “I” we say “like”.', 'หลัง “like” ใช้กริยา + -ing และประธาน “I” ใช้ “like”') }
          ]
        },
        writing: {
          fills: [
            { q: 'I like ___ (play) football.', a: ['playing'], why: W('After “like” we use verb + -ing.', 'หลัง “like” ใช้กริยา + -ing') },
            { q: 'She likes ___ (read) books.', a: ['reading'], why: W('like + verb-ing: reading.', 'like + กริยา-ing: reading') },
            { q: 'He ___ plays football on Sunday. (every week)', a: ['always'], why: W('“Always” means every time.', '“always” แปลว่า ทุกครั้ง') },
            { q: 'I ___ eat fish. (not ever)', a: ['never'], why: W('“Never” means not at any time.', '“never” แปลว่า ไม่เคย') },
            { q: 'We ___ walk in the park. (some days)', a: ['sometimes'], why: W('“Sometimes” means a few times.', '“sometimes” แปลว่า บางครั้ง') },
            { q: 'I like ___ (swim).', a: ['swimming'], why: W('swim → swimming (double the m).', 'swim → swimming (เติม m อีกตัวแล้วเติม -ing)') },
            { q: 'My ___ is dancing.', a: ['hobby'], why: W('What you like to do in free time is your hobby.', 'สิ่งที่ชอบทำในเวลาว่างคือ hobby') },
            { q: 'I like listening ___ music.', a: ['to'], why: W('We say “listen to”.', 'เราใช้ “listen to” (ฟัง)') }
          ],
          orders: [
            { s: 'I like playing football.', th: 'ฉันชอบเล่นฟุตบอล', why: W('Subject + like + verb-ing + thing.', 'ประธาน + like + กริยา-ing + สิ่งที่เล่น') },
            { s: 'She always reads at night.', th: 'เธออ่านหนังสือตอนกลางคืนเสมอ', why: W('“Always” goes before the verb “reads”.', '“always” อยู่หน้ากริยา “reads”') },
            { s: 'I never eat fish.', th: 'ฉันไม่เคยกินปลา', why: W('“Never” goes before the verb “eat”.', '“never” อยู่หน้ากริยา “eat”') },
            { s: 'We sometimes walk in the park.', th: 'บางครั้งเราเดินในสวนสาธารณะ', why: W('“Sometimes” goes before the verb “walk”.', '“sometimes” อยู่หน้ากริยา “walk”') }
          ],
          translate: [
            { th: 'ฉันชอบเล่นฟุตบอล', a: ['I like playing football'], why: W('ชอบ = like, เล่น = playing (verb-ing after like).', 'ชอบ = like, เล่น = playing (กริยา-ing หลัง like)') },
            { th: 'เธอชอบอ่านหนังสือ', a: ['She likes reading', 'She likes reading books', 'She likes reading a book'], why: W('With “she” we say “likes”.', 'ประธาน “she” ใช้ “likes”') },
            { th: 'ฉันไม่เคยกินปลา', a: ['I never eat fish'], why: W('ไม่เคย = never, placed before the verb.', 'ไม่เคย = never วางหน้ากริยา') },
            { th: 'เขาอ่านหนังสือตอนกลางคืนเสมอ', a: ['He always reads at night', 'He always reads books at night', 'He always reads a book at night'], why: W('เสมอ = always, before the verb. With “he”: reads.', 'เสมอ = always วางหน้ากริยา และประธาน “he” ใช้ reads') }
          ],
          free: {
            prompt: W('Write 3 sentences about your hobbies. Use like + -ing and always, sometimes or never.', 'เขียน 3 ประโยคเกี่ยวกับงานอดิเรกของคุณ ใช้ like + -ing และ always, sometimes หรือ never'),
            sample: 'I like reading. I always read at night. I never play football.',
            checklist: [
              W('I used like + verb-ing.', 'ฉันใช้ like + กริยา-ing'),
              W('I used always, sometimes or never.', 'ฉันใช้ always, sometimes หรือ never'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['My hobby is reading.', 'I like playing football.', 'I always read at night.', 'I never eat fish.', 'We sometimes walk in the park.'],
          question: { q: 'What do you like doing in your free time?', sample: 'I like reading.' }
        }
      },

      /* ================= Unit 10 ================= */
      {
        id: 'a1u10', title: 'Weather & Clothes', grammar: 'present continuous',
        brief: {
          vocab: {
            goal: W('Learn 12 words for the weather and for clothes.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับสภาพอากาศและเสื้อผ้า'),
            points: [
              W('Ask “What is the weather like?” Answer: It is sunny / rainy / windy.', 'ถามว่า “What is the weather like?” (อากาศเป็นอย่างไร) ตอบ: It is sunny / rainy / windy.'),
              W('We wear a coat when it is cold and a hat when it is sunny.', 'เราใส่ coat เมื่ออากาศหนาว และใส่ hat เมื่อแดดจัด')
            ]
          },
          listening: {
            goal: W('Understand a phone call about the weather and what people are doing now.', 'เข้าใจการคุยโทรศัพท์เรื่องอากาศและสิ่งที่แต่ละคนกำลังทำอยู่'),
            points: [
              W('Listen for “is / are + verb-ing”: it describes things happening now.', 'ฟัง “is / are + กริยา-ing” ซึ่งบอกสิ่งที่กำลังเกิดขึ้นตอนนี้'),
              W('Listen for the place and the weather in each place.', 'ฟังสถานที่และสภาพอากาศของแต่ละที่')
            ]
          },
          reading: {
            goal: W('Read a short text about a rainy day (about 70 words).', 'อ่านบทความสั้นเกี่ยวกับวันฝนตก (ประมาณ 70 คำ)'),
            points: [
              W('Text structure: (1) the weather, (2) what people are doing and wearing, (3) one person at home.', 'โครงสร้าง: (1) สภาพอากาศ (2) คนกำลังทำอะไรและใส่อะไร (3) คนหนึ่งที่อยู่ที่บ้าน'),
              W('Find the “-ing” words: they show what is happening now.', 'หาคำที่ลงท้าย “-ing” ซึ่งบอกสิ่งที่กำลังเกิดขึ้น')
            ]
          },
          writing: {
            goal: W('Write what is happening now with the present continuous.', 'เขียนสิ่งที่กำลังเกิดขึ้นด้วย present continuous'),
            points: [
              W('am / is / are + verb-ing: I am reading. She is wearing a hat. They are walking.', 'am / is / are + กริยา-ing: I am reading. (ฉันกำลังอ่าน) She is wearing a hat. (เธอกำลังใส่หมวก) They are walking. (พวกเขากำลังเดิน)'),
              W('For the weather: It is raining. It is sunny.', 'อากาศ: It is raining. (ฝนกำลังตก) It is sunny. (แดดจัด)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Say what the weather is like and what you are doing.', 'พูดว่าอากาศเป็นอย่างไรและคุณกำลังทำอะไร'),
            points: [
              W('Say the “-ing” clearly: wearing, walking.', 'ออกเสียง “-ing” ให้ชัด: wearing, walking'),
              W('Stress the weather word: It is RAINING.', 'เน้นคำบอกอากาศ: It is RAINING.')
            ]
          }
        },
        vocab: [
          { w: 'weather', th: 'อากาศ สภาพอากาศ', en: 'sun, rain, wind and clouds', e: '🌦️', ex: 'What is the weather like?', exTh: 'อากาศเป็นอย่างไร' },
          { w: 'sunny', th: 'แดดจัด', en: 'with a lot of sun', e: '☀️', ex: 'It is sunny today.', exTh: 'วันนี้แดดจัด' },
          { w: 'rainy', th: 'ฝนตก', en: 'with a lot of rain', e: '🌧️', ex: 'It is a rainy day.', exTh: 'เป็นวันฝนตก' },
          { w: 'cloudy', th: 'มีเมฆมาก', en: 'with a lot of clouds', e: '☁️', ex: 'It is cloudy in the morning.', exTh: 'ตอนเช้ามีเมฆมาก' },
          { w: 'cold', th: 'หนาว เย็น', en: 'not warm', e: '🥶', ex: 'It is cold in the morning.', exTh: 'ตอนเช้าอากาศหนาว' },
          { w: 'hot', th: 'ร้อน', en: 'very warm', e: '🥵', ex: 'It is very hot today.', exTh: 'วันนี้ร้อนมาก' },
          { w: 'windy', th: 'ลมแรง', en: 'with a lot of wind', e: '💨', ex: 'It is windy and cold.', exTh: 'ลมแรงและหนาว' },
          { w: 'coat', th: 'เสื้อโค้ท เสื้อคลุม', en: 'warm clothes you wear outside', e: '🧥', ex: 'My coat is new.', exTh: 'เสื้อโค้ทของฉันเป็นตัวใหม่' },
          { w: 'hat', th: 'หมวก', en: 'you wear it on your head', e: '👒', ex: 'She is wearing a hat.', exTh: 'เธอกำลังใส่หมวก' },
          { w: 'umbrella', th: 'ร่ม', en: 'you hold it over your head when it rains', e: '☂️', ex: 'I have an umbrella.', exTh: 'ฉันมีร่ม' },
          { w: 'wear', th: 'สวมใส่', en: 'to have clothes on your body', e: '👔', ex: 'I wear a coat when it is cold.', exTh: 'ฉันใส่เสื้อโค้ทเมื่ออากาศหนาว' },
          { w: 'today', th: 'วันนี้', en: 'this day', e: '📅', ex: 'It is hot today.', exTh: 'วันนี้ร้อน' }
        ],
        listening: {
          title: 'A Phone Call',
          text: 'Tom: Hello, Mia. Where are you?\nMia: I am at the park with my brother. We are walking.\nTom: What is the weather like?\nMia: It is sunny and hot today. I am wearing a hat.\nTom: Is your brother wearing a hat, too?\nMia: No, he is not. He is playing football.\nTom: Here it is rainy and windy. I am wearing a coat and I have an umbrella.\nMia: Oh no!',
          textTh: 'ทอม: สวัสดีมีย์ เธออยู่ไหน\nมีย์: ฉันอยู่ที่สวนสาธารณะกับน้องชาย เรากำลังเดินอยู่\nทอม: อากาศเป็นอย่างไร\nมีย์: วันนี้แดดจัดและร้อน ฉันกำลังใส่หมวก\nทอม: น้องชายเธอใส่หมวกด้วยไหม\nมีย์: ไม่ใส่ เขากำลังเล่นฟุตบอลอยู่\nทอม: ที่นี่ฝนตกและลมแรง ฉันใส่เสื้อโค้ทและมีร่ม\nมีย์: โอ๊ะ ไม่นะ!',
          gist: 'Mia is at the park in the sun. Tom is somewhere with rain and wind.',
          questions: [
            { t: 'mc', q: 'Where is Mia?', o: ['At the park', 'At home', 'At school', 'At a shop'], a: 0, why: W('“I am at the park with my brother.”', '“I am at the park with my brother.” (ฉันอยู่ที่สวนสาธารณะกับน้องชาย)') },
            { t: 'mc', q: 'What is the weather like for Mia?', o: ['Rainy and cold', 'Sunny and hot', 'Windy and cold', 'Cloudy'], a: 1, why: W('“It is sunny and hot today.”', '“It is sunny and hot today.” (วันนี้แดดจัดและร้อน)') },
            { t: 'mc', q: 'What is Mia wearing?', o: ['A coat', 'A hat', 'Shoes only', 'A bag'], a: 1, why: W('“I am wearing a hat.”', '“I am wearing a hat.” (ฉันกำลังใส่หมวก)') },
            { t: 'tf', q: "Mia's brother is wearing a hat.", a: false, why: W('Mia says “No, he is not.”', 'มีย์ตอบว่า “No, he is not.” (ไม่ใส่)') },
            { t: 'mc', q: "What is Mia's brother doing?", o: ['Reading', 'Playing football', 'Swimming', 'Sleeping'], a: 1, why: W('“He is playing football.”', '“He is playing football.” (เขากำลังเล่นฟุตบอล)') },
            { t: 'mc', q: 'What is the weather like for Tom?', o: ['Sunny and hot', 'Rainy and windy', 'Cloudy and hot', 'Sunny and cold'], a: 1, why: W('“Here it is rainy and windy.”', '“Here it is rainy and windy.” (ที่นี่ฝนตกและลมแรง)') },
            { t: 'tf', q: 'Tom has an umbrella.', a: true, why: W('“I have an umbrella.”', '“I have an umbrella.” (ฉันมีร่ม)') },
            { t: 'tf', q: 'Tom is wearing a hat.', a: false, why: W('Tom is wearing a coat, not a hat.', 'ทอมใส่เสื้อโค้ท ไม่ใช่หมวก') },
            { t: 'tf', q: 'Mia and her brother are walking.', a: true, why: W('“We are walking.”', '“We are walking.” (เรากำลังเดินอยู่)') },
            { t: 'mc', q: 'Who is talking on the phone?', o: ['Tom and Mia', 'Tom and Anna', 'Mia and her brother', 'Anna and Ben'], a: 0, why: W('Tom says “Hello, Mia.” They are Tom and Mia.', 'ทอมพูดว่า “Hello, Mia.” คนที่คุยกันคือทอมและมีย์') }
          ],
          dictation: ['It is raining.', 'She is wearing a hat.', 'What is the weather today?', 'They are walking in the park.']
        },
        reading: {
          title: 'A Rainy Day',
          text: 'It is a rainy day in the town. The weather is cold and windy. People are walking in the street. They are wearing coats and hats. A woman is carrying an umbrella. A boy is not wearing a coat. He is cold! Anna is at home. She is drinking hot tea and reading a book. She likes rainy days. Tom is at home, too. He is watching a movie.',
          textTh: 'เป็นวันฝนตกในเมือง อากาศหนาวและลมแรง ผู้คนกำลังเดินบนถนน พวกเขาสวมเสื้อโค้ทและหมวก ผู้หญิงคนหนึ่งกำลังถือร่ม เด็กชายคนหนึ่งไม่ได้ใส่เสื้อโค้ท เขาหนาว! แอนนาอยู่ที่บ้าน เธอกำลังดื่มชาร้อนและอ่านหนังสือ เธอชอบวันฝนตก ทอมก็อยู่ที่บ้านเหมือนกัน เขากำลังดูหนัง',
          gist: 'It is rainy, cold and windy in town. Anna stays at home with tea and a book.',
          tip: W('Use am / is / are + verb-ing for things happening now: People are walking. Anna is reading. For the weather we say: It is raining.', 'ใช้ am / is / are + กริยา-ing กับสิ่งที่กำลังเกิดขึ้นตอนนี้: People are walking. (ผู้คนกำลังเดิน) Anna is reading. (แอนนากำลังอ่านหนังสือ) ส่วนอากาศใช้: It is raining. (ฝนกำลังตก)'),
          questions: [
            { t: 'mc', q: 'What is the weather like?', o: ['Hot and sunny', 'Cold and windy', 'Cloudy and hot', 'Sunny and cold'], a: 1, why: W('“The weather is cold and windy.”', '“The weather is cold and windy.” (อากาศหนาวและลมแรง)') },
            { t: 'tf', q: 'It is a sunny day.', a: false, why: W('“It is a rainy day.”', '“It is a rainy day.” (เป็นวันฝนตก)') },
            { t: 'mc', q: 'What are the people doing?', o: ['Walking in the street', 'Playing football', 'Swimming', 'Sleeping'], a: 0, why: W('“People are walking in the street.”', '“People are walking in the street.” (ผู้คนกำลังเดินบนถนน)') },
            { t: 'mc', q: 'What are the people wearing?', o: ['Coats and hats', 'Shirts only', 'Shoes only', 'Bags'], a: 0, why: W('“They are wearing coats and hats.”', '“They are wearing coats and hats.” (พวกเขาสวมเสื้อโค้ทและหมวก)') },
            { t: 'mc', q: 'What is the woman carrying?', o: ['A bag', 'A book', 'An umbrella', 'A hat'], a: 2, why: W('“A woman is carrying an umbrella.”', '“A woman is carrying an umbrella.” (ผู้หญิงกำลังถือร่ม)') },
            { t: 'tf', q: 'The boy is wearing a coat.', a: false, why: W('“A boy is not wearing a coat.”', '“A boy is not wearing a coat.” (เด็กชายไม่ได้ใส่เสื้อโค้ท)') },
            { t: 'tf', q: 'The boy is cold.', a: true, why: W('“He is cold!”', '“He is cold!” (เขาหนาว)') },
            { t: 'mc', q: 'Where is Anna?', o: ['In the street', 'At home', 'At the park', 'At school'], a: 1, why: W('“Anna is at home.”', '“Anna is at home.” (แอนนาอยู่ที่บ้าน)') },
            { t: 'mc', q: 'What is Anna drinking?', o: ['Cold milk', 'Coffee', 'Hot tea', 'Water'], a: 2, why: W('“She is drinking hot tea.”', '“She is drinking hot tea.” (เธอกำลังดื่มชาร้อน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['Anna is reading a book.', 'Anna reading a book.', 'Anna is read a book.', 'Anna are reading a book.'], a: 0, why: W('Present continuous = is + verb-ing. With Anna we use “is”.', 'present continuous = is + กริยา-ing และประธาน Anna ใช้ “is”') }
          ]
        },
        writing: {
          fills: [
            { q: 'It ___ raining now.', a: ['is'], why: W('“It” goes with “is”: It is raining.', '“It” ใช้กับ “is”: It is raining.') },
            { q: 'I am ___ (wear) a hat.', a: ['wearing'], why: W('am + verb-ing: wearing.', 'am + กริยา-ing: wearing') },
            { q: 'She is ___ (read) a book.', a: ['reading'], why: W('is + verb-ing: reading.', 'is + กริยา-ing: reading') },
            { q: 'They ___ walking in the park.', a: ['are'], why: W('“They” goes with “are”.', '“They” ใช้กับ “are”') },
            { q: 'It is very ___ today. I wear a coat. (not hot)', a: ['cold'], why: W('You wear a coat when it is cold.', 'เราใส่เสื้อโค้ทเมื่ออากาศหนาว (cold)') },
            { q: 'I have an ___. It is raining.', a: ['umbrella'], why: W('You hold an umbrella when it rains. “An” goes before a vowel sound.', 'เราถือร่ม (umbrella) เมื่อฝนตก และใช้ “an” หน้าเสียงสระ') },
            { q: 'We are ___ (play) football.', a: ['playing'], why: W('are + verb-ing: playing.', 'are + กริยา-ing: playing') },
            { q: 'He ___ not wearing a coat.', a: ['is'], why: W('“He” goes with “is”: He is not wearing.', '“He” ใช้กับ “is”: He is not wearing.') }
          ],
          orders: [
            { s: 'It is raining now.', th: 'ตอนนี้ฝนกำลังตก', why: W('It + is + verb-ing + now.', 'It + is + กริยา-ing + now') },
            { s: 'She is wearing a hat.', th: 'เธอกำลังใส่หมวก', why: W('Subject + is + verb-ing + thing.', 'ประธาน + is + กริยา-ing + สิ่งของ') },
            { s: 'What is the weather today?', th: 'วันนี้อากาศเป็นอย่างไร', why: W('Question: What + is + the weather + today?', 'คำถาม: What + is + the weather + today?') },
            { s: 'They are walking in the park.', th: 'พวกเขากำลังเดินในสวนสาธารณะ', why: W('They + are + verb-ing + place.', 'They + are + กริยา-ing + สถานที่') }
          ],
          translate: [
            { th: 'วันนี้อากาศร้อน', a: ['It is hot today', "It's hot today"], why: W('อากาศ is “it” in English: It is hot today.', 'ภาษาอังกฤษใช้ “it” เป็นประธานเรื่องอากาศ: It is hot today.') },
            { th: 'ฝนกำลังตก', a: ['It is raining', "It's raining"], why: W('กำลังตก = is raining (is + verb-ing).', 'กำลังตก = is raining (is + กริยา-ing)') },
            { th: 'เธอกำลังใส่หมวก', a: ['She is wearing a hat', "She's wearing a hat"], why: W('กำลังใส่ = is wearing.', 'กำลังใส่ = is wearing') },
            { th: 'เรากำลังเดินในสวนสาธารณะ', a: ['We are walking in the park', "We're walking in the park"], why: W('We + are + walking.', 'We + are + walking') }
          ],
          free: {
            prompt: W('Write 3 sentences. Say what the weather is like and what you are doing now.', 'เขียน 3 ประโยค บอกว่าอากาศเป็นอย่างไรและตอนนี้คุณกำลังทำอะไร'),
            sample: 'It is sunny today. I am reading a book. My mother is cooking.',
            checklist: [
              W('I used am / is / are + verb-ing.', 'ฉันใช้ am / is / are + กริยา-ing'),
              W('I wrote about the weather.', 'ฉันเขียนเรื่องอากาศ'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['What is the weather today?', 'It is sunny and hot.', 'I am wearing a hat.', 'It is raining.', 'They are walking in the park.'],
          question: { q: 'What is the weather like today?', sample: 'It is hot today.' }
        }
      },

      /* ================= Unit 11 ================= */
      {
        id: 'a1u11', title: 'Around Town', grammar: 'can, directions (Turn left)',
        brief: {
          vocab: {
            goal: W('Learn 12 words for places in a town and for directions.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับสถานที่ในเมืองและการบอกทาง'),
            points: [
              W('Places: bank, station, park, market, street.', 'สถานที่: bank (ธนาคาร), station (สถานี), park (สวนสาธารณะ), market (ตลาด), street (ถนน)'),
              W('Directions: left, right, straight on.', 'ทิศทาง: left (ซ้าย), right (ขวา), straight on (ตรงไป)')
            ]
          },
          listening: {
            goal: W('Understand directions from one person to another.', 'เข้าใจการบอกทางจากคนหนึ่งถึงอีกคนหนึ่ง'),
            points: [
              W('Follow the order: first go straight, then turn.', 'ทำตามลำดับ: ไปตรงก่อน แล้วค่อยเลี้ยว'),
              W('Listen for the place where you turn: at the market.', 'ฟังสถานที่ที่ต้องเลี้ยว: at the market')
            ]
          },
          reading: {
            goal: W('Read a short text about a town and how to go to the park (about 70 words).', 'อ่านบทความสั้นเกี่ยวกับเมืองและวิธีไปสวนสาธารณะ (ประมาณ 70 คำ)'),
            points: [
              W('Text structure: (1) the town, (2) where places are, (3) the way to a place.', 'โครงสร้าง: (1) เมือง (2) สถานที่อยู่ตรงไหน (3) เส้นทางไปสถานที่หนึ่ง'),
              W('Follow the directions with your finger on a map in your head.', 'ลองทำตามเส้นทางในใจเหมือนดูแผนที่')
            ]
          },
          writing: {
            goal: W('Write about what you can do and give directions.', 'เขียนเรื่องสิ่งที่ทำได้และบอกทาง'),
            points: [
              W('can + base verb: I can swim. She can play football. (no -s after can)', 'can + กริยาช่องเดิม: I can swim. (ฉันว่ายน้ำได้) She can play football. (เธอเล่นฟุตบอลได้) ไม่เติม -s หลัง can'),
              W('Question: Can you help me? Answer: Yes, I can. / No, I cannot.', 'คำถาม: Can you help me? (ช่วยฉันได้ไหม) ตอบ: Yes, I can. / No, I cannot.'),
              W('Directions: Go straight on. Turn left. Turn right.', 'บอกทาง: Go straight on. (ตรงไป) Turn left. (เลี้ยวซ้าย) Turn right. (เลี้ยวขวา)'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Ask for and give directions.', 'ถามทางและบอกทาง'),
            points: [
              W('Start politely: Excuse me. Can you help me?', 'เริ่มอย่างสุภาพ: Excuse me. Can you help me?'),
              W('Say directions slowly: Go straight on. Turn left.', 'พูดการบอกทางช้าๆ: Go straight on. Turn left.')
            ]
          }
        },
        vocab: [
          { w: 'town', th: 'เมือง ตัวเมือง', en: 'a place with houses, shops and streets', e: '🏘️', ex: 'I live in a small town.', exTh: 'ฉันอาศัยอยู่ในเมืองเล็กๆ' },
          { w: 'street', th: 'ถนน', en: 'a road in a town with buildings', e: '🛣️', ex: 'The bank is in this street.', exTh: 'ธนาคารอยู่ในถนนสายนี้' },
          { w: 'bank', th: 'ธนาคาร', en: 'a place where you keep your money', e: '🏦', ex: 'The bank is next to the shop.', exTh: 'ธนาคารอยู่ข้างร้านค้า' },
          { w: 'station', th: 'สถานี', en: 'a place where buses or trains stop', e: '🚉', ex: 'The bus station is near here.', exTh: 'สถานีรถบัสอยู่ใกล้ๆ ที่นี่' },
          { w: 'bus', th: 'รถบัส รถเมล์', en: 'a big vehicle that takes many people', e: '🚌', ex: 'I go to school by bus.', exTh: 'ฉันไปโรงเรียนด้วยรถบัส' },
          { w: 'park', th: 'สวนสาธารณะ', en: 'a green place in a town', e: '🌳', ex: 'We walk in the park.', exTh: 'เราเดินในสวนสาธารณะ' },
          { w: 'market', th: 'ตลาด', en: 'a place where people buy and sell food', e: '🛍️', ex: 'I buy fruit at the market.', exTh: 'ฉันซื้อผลไม้ที่ตลาด' },
          { w: 'left', th: 'ซ้าย', en: 'the side opposite to right', e: '⬅️', ex: 'Turn left at the bank.', exTh: 'เลี้ยวซ้ายที่ธนาคาร' },
          { w: 'right', th: 'ขวา', en: 'the side opposite to left', e: '➡️', ex: 'Turn right at the park.', exTh: 'เลี้ยวขวาที่สวนสาธารณะ' },
          { w: 'straight', th: 'ตรง ตรงไป', en: 'in one direction, not turning', e: '⬆️', ex: 'Go straight on.', exTh: 'ตรงไปเรื่อยๆ' },
          { w: 'near', th: 'ใกล้', en: 'not far', e: '📍', ex: 'The station is near my house.', exTh: 'สถานีอยู่ใกล้บ้านของฉัน' },
          { w: 'map', th: 'แผนที่', en: 'a picture that shows where places are', e: '🗺️', ex: 'I have a map of the town.', exTh: 'ฉันมีแผนที่ของเมือง' }
        ],
        listening: {
          title: 'Where Is the Bank?',
          text: 'Ben: Excuse me. Can you help me? Where is the bank?\nAnna: Yes, I can. Go straight on. Turn left at the market.\nBen: Turn left at the market.\nAnna: Yes. Then the bank is on your right. It is next to the park.\nBen: Is it far?\nAnna: No, it is near. You can walk.\nBen: Thank you very much!',
          textTh: 'เบน: ขอโทษครับ ช่วยผมหน่อยได้ไหม ธนาคารอยู่ที่ไหน\nแอนนา: ได้ค่ะ ตรงไปเรื่อยๆ แล้วเลี้ยวซ้ายที่ตลาด\nเบน: เลี้ยวซ้ายที่ตลาด\nแอนนา: ใช่ค่ะ แล้วธนาคารจะอยู่ทางขวามือ อยู่ข้างสวนสาธารณะ\nเบน: ไกลไหมครับ\nแอนนา: ไม่ไกลค่ะ อยู่ใกล้ๆ เดินไปได้\nเบน: ขอบคุณมากครับ',
          gist: 'Ben asks Anna the way to the bank. She tells him to go straight, turn left at the market and look on the right.',
          questions: [
            { t: 'mc', q: 'What does Ben look for?', o: ['The bank', 'The park', 'The station', 'The market'], a: 0, why: W('Ben asks “Where is the bank?”', 'เบนถามว่า “Where is the bank?” (ธนาคารอยู่ที่ไหน)') },
            { t: 'mc', q: 'What is the first direction?', o: ['Turn left', 'Turn right', 'Go straight on', 'Stop'], a: 2, why: W('Anna says “Go straight on.” first.', 'แอนนาพูดว่า “Go straight on.” (ตรงไป) เป็นอย่างแรก') },
            { t: 'mc', q: 'Where does Ben turn left?', o: ['At the bank', 'At the market', 'At the park', 'At the station'], a: 1, why: W('“Turn left at the market.”', '“Turn left at the market.” (เลี้ยวซ้ายที่ตลาด)') },
            { t: 'tf', q: 'The bank is on the left.', a: false, why: W('“The bank is on your right.”', '“The bank is on your right.” (ธนาคารอยู่ทางขวา)') },
            { t: 'mc', q: 'What is next to the bank?', o: ['The park', 'The market', 'A school', 'A shop'], a: 0, why: W('“It is next to the park.”', '“It is next to the park.” (อยู่ข้างสวนสาธารณะ)') },
            { t: 'tf', q: 'The bank is far.', a: false, why: W('Anna says “No, it is near.”', 'แอนนาพูดว่า “No, it is near.” (ไม่ไกล อยู่ใกล้ๆ)') },
            { t: 'tf', q: 'Ben can walk to the bank.', a: true, why: W('“You can walk.”', '“You can walk.” (คุณเดินไปได้)') },
            { t: 'mc', q: 'What does Ben say at the end?', o: ['Thank you very much!', 'Sorry!', 'Goodbye!', 'Please!'], a: 0, why: W('“Thank you very much!”', '“Thank you very much!” (ขอบคุณมาก)') },
            { t: 'tf', q: 'Anna can help Ben.', a: true, why: W('Anna says “Yes, I can.”', 'แอนนาพูดว่า “Yes, I can.” (ได้ค่ะ)') },
            { t: 'mc', q: 'How many directions does Anna give before “on your right”?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('Two: “Go straight on” and “Turn left at the market”.', 'สองอย่าง: “Go straight on” (ตรงไป) และ “Turn left at the market” (เลี้ยวซ้ายที่ตลาด)') }
          ],
          dictation: ['Can you help me?', 'Turn left at the bank.', 'Go straight on.', 'The station is near.']
        },
        reading: {
          title: 'My Town',
          text: 'I live in a small town. My house is in Green Street. The station is near my house. The market is in the middle of the town. To go to the market, go straight on and turn left at the bank. The park is next to the market. I can walk to the park in ten minutes. In the park I can play football with my friends. I like my town.',
          textTh: 'ฉันอาศัยอยู่ในเมืองเล็กๆ บ้านของฉันอยู่ในถนนกรีน สถานีอยู่ใกล้บ้านของฉัน ตลาดอยู่ใจกลางเมือง ถ้าจะไปตลาด ให้ตรงไปแล้วเลี้ยวซ้ายที่ธนาคาร สวนสาธารณะอยู่ข้างตลาด ฉันเดินไปสวนสาธารณะได้ในสิบนาที ในสวนสาธารณะฉันเล่นฟุตบอลกับเพื่อนได้ ฉันชอบเมืองของฉัน',
          gist: 'The writer lives in a small town and explains how to go to the market and the park.',
          tip: W('can + verb (no -s): I can walk. She can play football. Directions: Go straight on. Turn left. Turn right.', 'can + กริยาช่องเดิม (ไม่เติม -s): I can walk. (ฉันเดินได้) She can play football. (เธอเล่นฟุตบอลได้) การบอกทาง: Go straight on. (ตรงไป) Turn left. (เลี้ยวซ้าย) Turn right. (เลี้ยวขวา)'),
          questions: [
            { t: 'mc', q: 'What size is the town?', o: ['Small', 'Big', 'Old', 'New'], a: 0, why: W('“I live in a small town.”', '“I live in a small town.” (ฉันอาศัยในเมืองเล็กๆ)') },
            { t: 'mc', q: 'Where is the writer’s house?', o: ['In Green Street', 'Next to the park', 'Near the bank', 'In the market'], a: 0, why: W('“My house is in Green Street.”', '“My house is in Green Street.” (บ้านอยู่ในถนนกรีน)') },
            { t: 'mc', q: 'What is near the writer’s house?', o: ['The station', 'The bank', 'The park', 'The market'], a: 0, why: W('“The station is near my house.”', '“The station is near my house.” (สถานีอยู่ใกล้บ้าน)') },
            { t: 'tf', q: 'The market is in the middle of the town.', a: true, why: W('“The market is in the middle of the town.”', '“The market is in the middle of the town.” (ตลาดอยู่ใจกลางเมือง)') },
            { t: 'mc', q: 'How do you go to the market?', o: ['Go straight on and turn left at the bank', 'Turn right at the station', 'Go straight on and turn right at the park', 'Turn left at the market'], a: 0, why: W('“Go straight on and turn left at the bank.”', '“go straight on and turn left at the bank” (ตรงไปแล้วเลี้ยวซ้ายที่ธนาคาร)') },
            { t: 'mc', q: 'What is next to the market?', o: ['The park', 'The bank', 'The station', 'A hospital'], a: 0, why: W('“The park is next to the market.”', '“The park is next to the market.” (สวนสาธารณะอยู่ข้างตลาด)') },
            { t: 'mc', q: 'How long does it take to walk to the park?', o: ['Five minutes', 'Ten minutes', 'Twenty minutes', 'One hour'], a: 1, why: W('“I can walk to the park in ten minutes.”', '“I can walk to the park in ten minutes.” (เดินไปสวนสาธารณะสิบนาที)') },
            { t: 'tf', q: 'The writer can play football in the park.', a: true, why: W('“In the park I can play football with my friends.”', '“In the park I can play football with my friends.” (เล่นฟุตบอลกับเพื่อนในสวนสาธารณะได้)') },
            { t: 'tf', q: 'The writer does not like the town.', a: false, why: W('The last sentence is “I like my town.”', 'ประโยคสุดท้ายคือ “I like my town.” (ฉันชอบเมืองของฉัน)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['I can walk to the park.', 'I can walks to the park.', 'I can to walk to the park.', 'I cans walk to the park.'], a: 0, why: W('After “can” we use the base verb: can walk.', 'หลัง “can” ใช้กริยาช่องเดิม: can walk') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ swim. (I know how)', a: ['can'], why: W('“Can” shows what you are able to do.', '“can” ใช้บอกสิ่งที่ทำได้') },
            { q: 'Can you ___ me?', a: ['help'], why: W('“Can you help me?” asks for help.', '“Can you help me?” ใช้ขอความช่วยเหลือ') },
            { q: 'Turn ___ at the bank. (←)', a: ['left'], why: W('The arrow points to the left.', 'ลูกศรชี้ไปทางซ้าย (left)') },
            { q: 'Turn ___ at the park. (→)', a: ['right'], why: W('The arrow points to the right.', 'ลูกศรชี้ไปทางขวา (right)') },
            { q: 'Go ___ on.', a: ['straight'], why: W('“Go straight on” means do not turn.', '“Go straight on” แปลว่า ตรงไปไม่ต้องเลี้ยว') },
            { q: 'The station is ___ my house. (not far)', a: ['near'], why: W('Not far = near.', 'ไม่ไกล = near') },
            { q: 'I have a ___ of the town.', a: ['map'], why: W('A picture of places is a map.', 'รูปแสดงที่ตั้งของสถานที่คือ map') },
            { q: 'He can ___ football.', a: ['play'], why: W('After “can” use the base verb: play.', 'หลัง “can” ใช้กริยาช่องเดิม: play') }
          ],
          orders: [
            { s: 'Can you help me?', th: 'คุณช่วยฉันได้ไหม', why: W('Question: Can + you + verb + me?', 'คำถาม: Can + you + กริยา + me?') },
            { s: 'Turn left at the bank.', th: 'เลี้ยวซ้ายที่ธนาคาร', why: W('Turn + direction + at + place.', 'Turn + ทิศทาง + at + สถานที่') },
            { s: 'Go straight on.', th: 'ตรงไปเรื่อยๆ', why: W('A short direction: Go + straight + on.', 'การบอกทางสั้นๆ: Go + straight + on') },
            { s: 'I can swim.', th: 'ฉันว่ายน้ำได้', why: W('Subject + can + base verb.', 'ประธาน + can + กริยาช่องเดิม') }
          ],
          translate: [
            { th: 'ฉันว่ายน้ำได้', a: ['I can swim'], why: W('ได้ (able to) = can. I can swim.', 'ทำได้ = can: I can swim') },
            { th: 'เลี้ยวซ้ายที่ธนาคาร', a: ['Turn left at the bank'], why: W('เลี้ยวซ้าย = turn left, ที่ = at.', 'เลี้ยวซ้าย = turn left, ที่ = at') },
            { th: 'ธนาคารอยู่ใกล้สถานี', a: ['The bank is near the station'], why: W('ใกล้ = near.', 'ใกล้ = near') },
            { th: 'คุณช่วยฉันได้ไหม', a: ['Can you help me'], why: W('A question with can: Can you help me?', 'คำถามที่ใช้ can: Can you help me?') }
          ],
          free: {
            prompt: W('Write 3 sentences. Say what you can do and where a place is.', 'เขียน 3 ประโยค บอกสิ่งที่คุณทำได้และสถานที่แห่งหนึ่งอยู่ที่ไหน'),
            sample: 'I can swim. The bank is near the market. Turn left at the park.',
            checklist: [
              W('I used can + a base verb.', 'ฉันใช้ can + กริยาช่องเดิม'),
              W('I wrote one place or direction.', 'ฉันเขียนสถานที่หรือการบอกทางอย่างน้อยหนึ่งอย่าง'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['Where is the bank?', 'Turn left at the market.', 'Go straight on.', 'The station is near.', 'I can walk to the park.'],
          question: { q: 'Can you swim?', sample: 'Yes, I can.' }
        }
      },

      /* ================= Unit 12 ================= */
      {
        id: 'a1u12', title: 'Last Weekend', grammar: 'was / were, past simple (regular)',
        brief: {
          vocab: {
            goal: W('Learn 12 words for talking about the past.', 'เรียนคำศัพท์ 12 คำสำหรับเล่าเรื่องในอดีต'),
            points: [
              W('Time words: yesterday, last, weekend.', 'คำบอกเวลา: yesterday (เมื่อวาน), last (ที่แล้ว), weekend (สุดสัปดาห์)'),
              W('Action words: visit, watch, clean, listen, help, stay, call.', 'คำกริยา: visit, watch, clean, listen, help, stay, call')
            ]
          },
          listening: {
            goal: W('Understand two people talking about their weekend.', 'เข้าใจบทสนทนาของสองคนที่เล่าเรื่องสุดสัปดาห์ที่ผ่านมา'),
            points: [
              W('Listen for past words: was, were and verbs with -ed (visited, watched).', 'ฟังคำอดีต: was, were และกริยาที่ลงท้าย -ed (visited, watched)'),
              W('Listen for the day: on Saturday, on Sunday.', 'ฟังวัน: on Saturday, on Sunday')
            ]
          },
          reading: {
            goal: W('Read a short text about a weekend (about 80 words).', 'อ่านบทความสั้นเกี่ยวกับสุดสัปดาห์ (ประมาณ 80 คำ)'),
            points: [
              W('Text structure: (1) a main sentence about the weekend, (2) Saturday, (3) Sunday, (4) how the writer felt.', 'โครงสร้าง: (1) ประโยคหลักเกี่ยวกับสุดสัปดาห์ (2) วันเสาร์ (3) วันอาทิตย์ (4) ความรู้สึกของผู้เขียน'),
              W('Find the -ed verbs. They tell what happened.', 'หากริยาที่ลงท้าย -ed ซึ่งบอกสิ่งที่เกิดขึ้น')
            ]
          },
          writing: {
            goal: W('Write about the past with was / were and the past simple.', 'เขียนเรื่องในอดีตด้วย was / were และ past simple'),
            points: [
              W('was / were: I was, he / she / it was · you / we / they were.', 'was / were เป็นรูปอดีตของ be: I was, he / she / it was · you / we / they were'),
              W('Regular verbs add -ed: visit → visited, watch → watched, clean → cleaned, stay → stayed.', 'กริยาปกติเติม -ed: visit → visited, watch → watched, clean → cleaned, stay → stayed'),
              W('The same form for all people: I visited, she visited, they visited.', 'ใช้รูปเดียวกันกับทุกประธาน: I visited, she visited, they visited'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about your weekend.', 'พูดเรื่องสุดสัปดาห์ของคุณ'),
            points: [
              W('Say the -ed ending: visited (/ɪd/), watched (/t/), cleaned (/d/).', 'ออกเสียงท้าย -ed: visited (/ɪd/), watched (/t/), cleaned (/d/)'),
              W('Say the time first: Last weekend …', 'พูดเวลาก่อน: Last weekend …')
            ]
          }
        },
        vocab: [
          { w: 'weekend', th: 'วันหยุดสุดสัปดาห์', en: 'Saturday and Sunday', e: '🗓️', ex: 'I am at home on the weekend.', exTh: 'ฉันอยู่บ้านวันหยุดสุดสัปดาห์' },
          { w: 'yesterday', th: 'เมื่อวาน', en: 'the day before today', e: '⏪', ex: 'Yesterday was Sunday.', exTh: 'เมื่อวานเป็นวันอาทิตย์' },
          { w: 'last', th: 'ที่แล้ว ล่าสุด', en: 'the one before this one', e: '⬅️', ex: 'Last week I was at home.', exTh: 'สัปดาห์ที่แล้วฉันอยู่บ้าน' },
          { w: 'visit', th: 'เยี่ยม ไปเยี่ยม', en: 'to go and see a person or a place', e: '🏡', ex: 'I want to visit my grandmother.', exTh: 'ฉันอยากไปเยี่ยมคุณยาย' },
          { w: 'watch', th: 'ดู', en: 'to look at something for some time', e: '📺', ex: 'I like to watch movies.', exTh: 'ฉันชอบดูภาพยนตร์' },
          { w: 'clean', th: 'ทำความสะอาด', en: 'to make something not dirty', e: '🧹', ex: 'We clean the house on Saturday.', exTh: 'เราทำความสะอาดบ้านวันเสาร์' },
          { w: 'listen', th: 'ฟัง', en: 'to try to hear something', e: '👂', ex: 'I listen to music.', exTh: 'ฉันฟังเพลง' },
          { w: 'help', th: 'ช่วย ช่วยเหลือ', en: 'to do something good for someone', e: '🤝', ex: 'I help my mother.', exTh: 'ฉันช่วยแม่' },
          { w: 'stay', th: 'อยู่ พักอยู่', en: 'to be in one place', e: '🛋️', ex: 'I stay at home on Sunday.', exTh: 'ฉันอยู่บ้านวันอาทิตย์' },
          { w: 'call', th: 'โทรหา เรียก', en: 'to phone someone', e: '📞', ex: 'I call my mother every day.', exTh: 'ฉันโทรหาแม่ทุกวัน' },
          { w: 'happy', th: 'มีความสุข', en: 'feeling good', e: '😄', ex: 'I am happy today.', exTh: 'วันนี้ฉันมีความสุข' },
          { w: 'tired', th: 'เหนื่อย', en: 'you want to rest or sleep', e: '🥱', ex: 'I am tired.', exTh: 'ฉันเหนื่อย' }
        ],
        listening: {
          title: 'How Was Your Weekend?',
          text: 'Anna: Hi, Tom! How was your weekend?\nTom: It was good, thank you. On Saturday I visited my grandmother. We cooked dinner together.\nAnna: Was it fun?\nTom: Yes, it was. On Sunday I stayed at home. I watched a movie and I cleaned my room. How was your weekend?\nAnna: I was tired. I worked on Saturday and on Sunday I helped my mother.',
          textTh: 'แอนนา: สวัสดีทอม สุดสัปดาห์เป็นอย่างไรบ้าง\nทอม: ดีมาก ขอบคุณ วันเสาร์ฉันไปเยี่ยมคุณยาย เราทำอาหารเย็นด้วยกัน\nแอนนา: สนุกไหม\nทอม: สนุก วันอาทิตย์ฉันอยู่บ้าน ฉันดูหนังและทำความสะอาดห้อง แล้วสุดสัปดาห์ของเธอล่ะ\nแอนนา: ฉันเหนื่อย ฉันทำงานวันเสาร์ และวันอาทิตย์ฉันช่วยแม่',
          gist: 'Tom had a good, fun weekend. Anna was tired because she worked and helped her mother.',
          questions: [
            { t: 'mc', q: 'Who did Tom visit on Saturday?', o: ['His grandmother', 'His friend', 'His teacher', 'His brother'], a: 0, why: W('“On Saturday I visited my grandmother.”', '“On Saturday I visited my grandmother.” (วันเสาร์ฉันไปเยี่ยมคุณยาย)') },
            { t: 'mc', q: 'What did Tom and his grandmother do together?', o: ['Cooked dinner', 'Watched a movie', 'Cleaned the house', 'Played football'], a: 0, why: W('“We cooked dinner together.”', '“We cooked dinner together.” (เราทำอาหารเย็นด้วยกัน)') },
            { t: 'tf', q: "Tom's weekend was good.", a: true, why: W('Tom says “It was good, thank you.”', 'ทอมพูดว่า “It was good, thank you.” (ดีมาก ขอบคุณ)') },
            { t: 'mc', q: 'Where was Tom on Sunday?', o: ['At home', 'At the park', 'At school', 'At the market'], a: 0, why: W('“On Sunday I stayed at home.”', '“On Sunday I stayed at home.” (วันอาทิตย์ฉันอยู่บ้าน)') },
            { t: 'mc', q: 'What did Tom watch?', o: ['A movie', 'Football', 'The news', 'A game'], a: 0, why: W('“I watched a movie.”', '“I watched a movie.” (ฉันดูหนัง)') },
            { t: 'tf', q: 'Tom cleaned his room.', a: true, why: W('“I cleaned my room.”', '“I cleaned my room.” (ฉันทำความสะอาดห้อง)') },
            { t: 'mc', q: 'How was Anna?', o: ['Happy', 'Tired', 'Hungry', 'Cold'], a: 1, why: W('“I was tired.”', '“I was tired.” (ฉันเหนื่อย)') },
            { t: 'mc', q: 'What did Anna do on Saturday?', o: ['She worked', 'She visited her grandmother', 'She stayed at home', 'She watched a movie'], a: 0, why: W('“I worked on Saturday.”', '“I worked on Saturday.” (ฉันทำงานวันเสาร์)') },
            { t: 'tf', q: 'Anna helped her friend on Sunday.', a: false, why: W('“I helped my mother.” She helped her mother, not a friend.', '“I helped my mother.” เธอช่วยแม่ ไม่ใช่เพื่อน') },
            { t: 'tf', q: 'Tom visited his grandfather.', a: false, why: W('Tom visited his grandmother.', 'ทอมไปเยี่ยมคุณยาย (grandmother) ไม่ใช่คุณตา') }
          ],
          dictation: ['I visited my friend.', 'We watched a movie.', 'She was tired.', 'They were at home yesterday.']
        },
        reading: {
          title: 'My Weekend',
          text: 'Last weekend I was very busy. On Saturday I visited my friend Lin. She is very nice. We walked in the park and we talked. We were happy. In the evening I called my mother. On Sunday I stayed at home. I cleaned my room and I watched a movie. In the evening I was tired. I listened to music and I slept at ten.',
          textTh: 'สุดสัปดาห์ที่แล้วฉันยุ่งมาก วันเสาร์ฉันไปเยี่ยมลินเพื่อนของฉัน เธอใจดีมาก เราเดินในสวนสาธารณะและคุยกัน เรามีความสุข ตอนเย็นฉันโทรหาแม่ วันอาทิตย์ฉันอยู่บ้าน ฉันทำความสะอาดห้องและดูหนัง ตอนเย็นฉันเหนื่อย ฉันฟังเพลงและนอนตอนสี่ทุ่ม',
          gist: 'The writer visited a friend on Saturday and stayed at home on Sunday. At the end the writer was tired.',
          tip: W('Regular verbs add -ed for the past: visit → visited, watch → watched. be: I was, he / she was, you / we / they were.', 'กริยาปกติเติม -ed เพื่อบอกอดีต: visit → visited, watch → watched ส่วน be: I was, he / she was, you / we / they were'),
          questions: [
            { t: 'mc', q: 'How was the writer last weekend?', o: ['Very busy', 'Very bored', 'Very sad', 'Very hungry'], a: 0, why: W('“Last weekend I was very busy.”', '“Last weekend I was very busy.” (สุดสัปดาห์ที่แล้วฉันยุ่งมาก)') },
            { t: 'mc', q: 'Who did the writer visit on Saturday?', o: ['Lin', 'A teacher', 'A grandmother', 'A brother'], a: 0, why: W('“I visited my friend Lin.”', '“I visited my friend Lin.” (ฉันไปเยี่ยมลินเพื่อน)') },
            { t: 'mc', q: 'Where did they walk?', o: ['In the park', 'In the market', 'In the garden', 'At school'], a: 0, why: W('“We walked in the park.”', '“We walked in the park.” (เราเดินในสวนสาธารณะ)') },
            { t: 'tf', q: 'They were happy on Saturday.', a: true, why: W('“We were happy.”', '“We were happy.” (เรามีความสุข)') },
            { t: 'mc', q: 'Who did the writer call in the evening?', o: ['Her mother', 'Her friend', 'Her teacher', 'Her sister'], a: 0, why: W('“In the evening I called my mother.”', '“In the evening I called my mother.” (ตอนเย็นฉันโทรหาแม่)') },
            { t: 'tf', q: 'The writer stayed at home on Sunday.', a: true, why: W('“On Sunday I stayed at home.”', '“On Sunday I stayed at home.” (วันอาทิตย์ฉันอยู่บ้าน)') },
            { t: 'mc', q: 'What did the writer clean?', o: ['The room', 'The kitchen', 'The garden', 'The car'], a: 0, why: W('“I cleaned my room.”', '“I cleaned my room.” (ฉันทำความสะอาดห้อง)') },
            { t: 'tf', q: 'The writer watched football on Sunday.', a: false, why: W('“I watched a movie.” It was a movie, not football.', '“I watched a movie.” เป็นภาพยนตร์ ไม่ใช่ฟุตบอล') },
            { t: 'mc', q: 'How was the writer in the evening on Sunday?', o: ['Tired', 'Hungry', 'Cold', 'Happy'], a: 0, why: W('“In the evening I was tired.”', '“In the evening I was tired.” (ตอนเย็นฉันเหนื่อย)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['I visited my friend.', 'I visit my friend yesterday.', 'I visiting my friend.', 'I visits my friend.'], a: 0, why: W('For the past we add -ed: visited.', 'เล่าเรื่องในอดีตเติม -ed: visited') }
          ]
        },
        writing: {
          fills: [
            { q: 'Yesterday I ___ (visit) my friend.', a: ['visited'], why: W('Regular verb + -ed: visited.', 'กริยาปกติ + -ed: visited') },
            { q: 'We ___ (watch) a movie last night.', a: ['watched'], why: W('watch + -ed = watched.', 'watch + -ed = watched') },
            { q: 'I ___ (clean) my room on Sunday.', a: ['cleaned'], why: W('clean + -ed = cleaned.', 'clean + -ed = cleaned') },
            { q: 'She ___ tired last night.', a: ['was'], why: W('“She” goes with “was” in the past.', 'ประธาน “she” ใช้ “was” ในอดีต') },
            { q: 'They ___ at home yesterday.', a: ['were'], why: W('“They” goes with “were” in the past.', 'ประธาน “they” ใช้ “were” ในอดีต') },
            { q: 'I ___ (call) my mother.', a: ['called'], why: W('call + -ed = called.', 'call + -ed = called') },
            { q: 'I ___ (stay) at home last weekend.', a: ['stayed'], why: W('stay + -ed = stayed.', 'stay + -ed = stayed') },
            { q: 'He ___ (listen) to music.', a: ['listened'], why: W('listen + -ed = listened.', 'listen + -ed = listened') }
          ],
          orders: [
            { s: 'I visited my friend.', th: 'ฉันไปเยี่ยมเพื่อน', why: W('Subject + verb-ed + object.', 'ประธาน + กริยา-ed + กรรม') },
            { s: 'We watched a movie.', th: 'เราดูหนัง', why: W('Subject + watched + a + movie.', 'ประธาน + watched + a + movie') },
            { s: 'She was tired.', th: 'เธอเหนื่อย', why: W('She + was + adjective.', 'She + was + คำคุณศัพท์') },
            { s: 'They were at home yesterday.', th: 'เมื่อวานพวกเขาอยู่บ้าน', why: W('They + were + place + yesterday.', 'They + were + สถานที่ + yesterday') }
          ],
          translate: [
            { th: 'เมื่อวานฉันไปเยี่ยมเพื่อน', a: ['I visited my friend yesterday', 'Yesterday I visited my friend'], why: W('เยี่ยม = visit, in the past = visited.', 'เยี่ยม = visit อดีตคือ visited') },
            { th: 'เมื่อคืนเราดูหนัง', a: ['We watched a movie last night', 'Last night we watched a movie'], why: W('ดู = watch, in the past = watched.', 'ดู = watch อดีตคือ watched') },
            { th: 'เมื่อวานฉันเหนื่อย', a: ['I was tired yesterday', 'Yesterday I was tired'], why: W('With “I” the past of be is “was”.', 'ประธาน “I” อดีตของ be คือ “was”') },
            { th: 'เมื่อวานพวกเขาอยู่ที่บ้าน', a: ['They were at home yesterday', 'Yesterday they were at home', 'They stayed at home yesterday', 'Yesterday they stayed at home'], why: W('With “they” the past of be is “were”.', 'ประธาน “they” อดีตของ be คือ “were”') }
          ],
          free: {
            prompt: W('Write 3 sentences about last weekend.', 'เขียน 3 ประโยคเกี่ยวกับสุดสัปดาห์ที่แล้ว'),
            sample: 'Last weekend I visited my friend. We watched a movie. I was happy.',
            checklist: [
              W('I used a past verb (-ed) or was / were.', 'ฉันใช้กริยาอดีต (-ed) หรือ was / were'),
              W('I wrote about last weekend or yesterday.', 'ฉันเขียนเรื่องสุดสัปดาห์ที่แล้วหรือเมื่อวาน'),
              W('Every sentence starts with a capital letter.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่'),
              W('Every sentence ends with a full stop.', 'ทุกประโยคจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['Last weekend I was at home.', 'I visited my friend.', 'We watched a movie.', 'I was tired.', 'They were at home.'],
          question: { q: 'How was your weekend?', sample: 'It was good.' }
        }
      },
    ]
  };

  /* ===== A1 level exam bank (Phase 2b) =====
     One attempt uses: Vocabulary 10, Grammar 10, Reading 2 texts x 4 = 8, Listening 2 dialogues x 4 = 8, Writing 4 (fixed answers),
     Speaking 2 sentences (not scored). The bank is about 2x that size, so a new attempt uses questions not used before. */
  window.LEVEL_DATA.A1.exam = {
    vocab: [
      { t: 'mc', q: 'Which word means “the first meal of the day”?', o: ['breakfast', 'lunch', 'dinner', 'night'], a: 0, why: W('Breakfast is the first meal, in the morning.', 'breakfast คืออาหารมื้อแรกของวัน ตอนเช้า') },
      { t: 'mc', q: 'This shirt is not expensive. It is ___.', o: ['cheap', 'early', 'windy', 'hungry'], a: 0, why: W('Not expensive means cheap (low price).', 'ไม่แพง แปลว่า ถูก (cheap)') },
      { t: 'mc', q: 'A person who grows food on a farm is a ___.', o: ['pilot', 'farmer', 'singer', 'waiter'], a: 1, why: W('A farmer works on a farm and grows food.', 'farmer ทำงานในฟาร์มและปลูกอาหาร') },
      { t: 'mc', q: 'Your mother’s mother is your ___.', o: ['sister', 'daughter', 'grandmother', 'baby'], a: 2, why: W('The mother of your mother is your grandmother.', 'แม่ของแม่คือ grandmother (ยาย)') },
      { t: 'mc', q: 'You use an ___ when it rains.', o: ['umbrella', 'hat', 'map', 'bag'], a: 0, why: W('An umbrella keeps the rain off you.', 'umbrella (ร่ม) กันฝน') },
      { t: 'mc', q: '___ is the day before today.', o: ['Tomorrow', 'Yesterday', 'Weekend', 'Morning'], a: 1, why: W('Yesterday = the day before today.', 'yesterday = เมื่อวาน (วันก่อนวันนี้)') },
      { t: 'mc', q: 'The room where you sleep is the ___.', o: ['kitchen', 'bathroom', 'garden', 'bedroom'], a: 3, why: W('We sleep in the bedroom.', 'เรานอนในห้องนอน (bedroom)') },
      { t: 'mc', q: 'What is the opposite of “hot”?', o: ['sunny', 'cold', 'windy', 'happy'], a: 1, why: W('Hot is very warm. Cold is the opposite.', 'hot (ร้อน) ตรงข้ามคือ cold (หนาว)') },
      { t: 'mc', q: 'I am ___. I want some rice.', o: ['tired', 'cheap', 'hungry', 'near'], a: 2, why: W('When you want food you are hungry.', 'เมื่ออยากกินอาหารแปลว่าหิว (hungry)') },
      { t: 'mc', q: 'A place where doctors and nurses help sick people is a ___.', o: ['hospital', 'market', 'station', 'bank'], a: 0, why: W('Doctors and nurses work in a hospital.', 'หมอและพยาบาลทำงานใน hospital (โรงพยาบาล)') },
      { t: 'mc', q: 'Twenty and thirty make ___.', o: ['forty', 'fifty', 'sixty', 'ninety'], a: 1, why: W('20 + 30 = 50 = fifty.', '20 + 30 = 50 = fifty') },
      { t: 'mc', q: 'What does “never” mean?', o: ['Every time', 'A few times', 'Not at any time', 'Early'], a: 2, why: W('Never = not at any time.', 'never = ไม่เคยเลย') },
      { t: 'mc', q: 'Turn ___ at the bank. (the opposite of “right”)', o: ['left', 'straight', 'near', 'last'], a: 0, why: W('The opposite of right is left.', 'ตรงข้ามกับ right (ขวา) คือ left (ซ้าย)') },
      { t: 'mc', q: 'Nice to ___ you.', o: ['help', 'meet', 'call', 'stay'], a: 1, why: W('“Nice to meet you” is the phrase we use.', 'ประโยคที่ใช้คือ “Nice to meet you”') },
      { t: 'mc', q: 'A person who flies a plane is a ___.', o: ['driver', 'cook', 'pilot', 'doctor'], a: 2, why: W('A pilot flies a plane.', 'pilot คือผู้ขับเครื่องบิน') },
      { t: 'mc', q: 'We drink ___ in the morning. It is hot and brown.', o: ['milk', 'water', 'coffee', 'juice'], a: 2, why: W('Coffee is a hot brown drink.', 'coffee คือเครื่องดื่มร้อนสีน้ำตาล') },
      { t: 'mc', q: 'It is sunny and ___ today. I want cold water.', o: ['hot', 'cheap', 'left', 'early'], a: 0, why: W('Sunny days are often hot. Then we want cold water.', 'วันที่แดดจัดมักจะร้อน (hot) เลยอยากดื่มน้ำเย็น') },
      { t: 'mc', q: 'The shirt is twenty ___.', o: ['dollars', 'bread', 'bags', 'beds'], a: 0, why: W('Dollars are money. We use a money word after a price.', 'dollars คือเงิน เราใช้คำเรียกเงินหลังราคา') },
      { t: 'mc', q: 'You wear ___ on your feet.', o: ['shirts', 'hats', 'shoes', 'coats'], a: 2, why: W('Shoes go on your feet.', 'shoes (รองเท้า) ใส่ที่เท้า') },
      { t: 'mc', q: 'Saturday and Sunday are the ___.', o: ['morning', 'weekend', 'night', 'time'], a: 1, why: W('Saturday and Sunday = the weekend.', 'วันเสาร์และอาทิตย์ = weekend') }
    ],
    grammar: [
      { t: 'mc', q: 'She ___ a doctor.', o: ['am', 'is', 'are', 'be'], a: 1, why: W('With “she” we use “is”.', 'ประธาน “she” ใช้ “is”') },
      { t: 'mc', q: 'This is Tom. Is this ___ book? (asking Tom)', o: ['my', 'your', 'her', 'we'], a: 1, why: W('You are asking Tom, so use “your”.', 'ถามทอม จึงใช้ “your” (ของคุณ)') },
      { t: 'mc', q: 'He ___ two brothers.', o: ['have', 'has', 'are', 'is'], a: 1, why: W('With “he” we use “has”.', 'ประธาน “he” ใช้ “has”') },
      { t: 'mc', q: 'I ___ a big family.', o: ['has', 'is', 'have', 'am'], a: 2, why: W('With “I” we use “have”.', 'ประธาน “I” ใช้ “have”') },
      { t: 'mc', q: 'This is ___ umbrella.', o: ['a', 'an', 'any', 'some'], a: 1, why: W('“Umbrella” starts with a vowel sound, so we use “an”.', '“umbrella” ขึ้นต้นด้วยเสียงสระ จึงใช้ “an”') },
      { t: 'mc', q: 'He is ___ pilot.', o: ['an', 'a', 'any', 'some'], a: 1, why: W('“Pilot” starts with a consonant sound: a pilot.', '“pilot” ขึ้นต้นด้วยเสียงพยัญชนะ: a pilot') },
      { t: 'mc', q: 'I ___ up at six every day.', o: ['wakes', 'waking', 'wake', 'woke'], a: 2, why: W('With “I” we use the base verb: wake.', 'ประธาน “I” ใช้กริยาช่องเดิม: wake') },
      { t: 'mc', q: 'She ___ work at eight.', o: ['start', 'starts', 'starting', 'are start'], a: 1, why: W('With “she” we add -s: starts.', 'ประธาน “she” ต้องเติม -s: starts') },
      { t: 'mc', q: 'I have ___ eggs.', o: ['any', 'a', 'some', 'an'], a: 2, why: W('In a positive sentence with plural food we use “some”.', 'ประโยคบอกเล่ากับของที่นับได้หลายชิ้นใช้ “some”') },
      { t: 'mc', q: 'Do you have ___ milk?', o: ['some', 'any', 'a', 'an'], a: 1, why: W('In a question we use “any”.', 'ในประโยคคำถามใช้ “any”') },
      { t: 'mc', q: 'There ___ three chairs in the room.', o: ['is', 'am', 'are', 'be'], a: 2, why: W('Three chairs = more than one, so “There are”.', 'เก้าอี้สามตัว มากกว่าหนึ่ง จึงใช้ “There are”') },
      { t: 'mc', q: 'The book is ___ the sofa.', o: ['on', 'in', 'at', 'to'], a: 0, why: W('Something on top of the sofa is “on the sofa”.', 'ของที่อยู่ข้างบนโซฟาใช้ “on the sofa”') },
      { t: 'mc', q: '___ is this bag? It is fifty dollars.', o: ['How', 'How much', 'How many', 'What'], a: 1, why: W('To ask the price we say “How much”.', 'ถามราคาใช้ “How much”') },
      { t: 'mc', q: 'Look at ___ bag over there. (far from me)', o: ['this', 'that', 'these', 'a'], a: 1, why: W('Things far from you use “that”.', 'ของที่อยู่ไกลตัวใช้ “that”') },
      { t: 'mc', q: 'I like ___ football.', o: ['play', 'plays', 'playing', 'to playing'], a: 2, why: W('After “like” we use verb + -ing.', 'หลัง “like” ใช้กริยา + -ing') },
      { t: 'mc', q: 'He ___ eats fish. He does not like it.', o: ['always', 'sometimes', 'never', 'every'], a: 2, why: W('He does not like fish, so he never eats it.', 'เขาไม่ชอบปลา จึง never (ไม่เคย) กินปลา') },
      { t: 'mc', q: 'Look! It ___ raining.', o: ['are', 'is', 'am', 'be'], a: 1, why: W('“It” goes with “is”: It is raining.', '“It” ใช้กับ “is”: It is raining.') },
      { t: 'mc', q: 'I ___ swim. I am very fast.', o: ['can', 'cans', 'am', 'do'], a: 0, why: W('“Can” shows what you are able to do.', '“can” บอกสิ่งที่เราทำได้') },
      { t: 'mc', q: 'We ___ at home last night.', o: ['was', 'were', 'are', 'is'], a: 1, why: W('“We” goes with “were” in the past.', 'ประธาน “we” ใช้ “were” ในอดีต') },
      { t: 'mc', q: 'I ___ my friend yesterday.', o: ['visit', 'visits', 'visited', 'visiting'], a: 2, why: W('“Yesterday” = past, so we add -ed: visited.', '“yesterday” คืออดีต จึงเติม -ed: visited') }
    ],
    reading: [
      {
        title: 'My Neighbour',
        text: 'My neighbour is Mr. Smith. He is a driver. He has a big house and a small garden. There are two cats in the garden. Mr. Smith wakes up at five o’clock. He starts work at six. He always drinks some coffee before work. He never eats breakfast. In his free time he likes playing football with his son. He is a good neighbour.',
        textTh: 'เพื่อนบ้านของฉันคือคุณสมิธ เขาเป็นคนขับรถ เขามีบ้านหลังใหญ่และสวนเล็กๆ มีแมวสองตัวในสวน คุณสมิธตื่นตอนห้าโมงเช้า เขาเริ่มงานตอนหกโมง เขาดื่มกาแฟก่อนไปทำงานเสมอ เขาไม่เคยกินอาหารเช้า ในเวลาว่างเขาชอบเล่นฟุตบอลกับลูกชาย เขาเป็นเพื่อนบ้านที่ดี',
        gist: 'Mr. Smith is a driver. He has a house, a garden and two cats. He never eats breakfast.',
        questions: [
          { t: 'mc', q: "What is Mr. Smith's job?", o: ['Driver', 'Doctor', 'Farmer', 'Cook'], a: 0, why: W('“He is a driver.”', '“He is a driver.” (เขาเป็นคนขับรถ)') },
          { t: 'mc', q: 'How many cats are in the garden?', o: ['One', 'Two', 'Three', 'Four'], a: 1, why: W('“There are two cats in the garden.”', '“There are two cats in the garden.” (มีแมวสองตัวในสวน)') },
          { t: 'tf', q: 'Mr. Smith eats breakfast every day.', a: false, why: W('“He never eats breakfast.” Never = not at any time.', '“He never eats breakfast.” never แปลว่า ไม่เคยเลย') },
          { t: 'mc', q: 'What does Mr. Smith like doing in his free time?', o: ['Reading', 'Swimming', 'Playing football', 'Cooking'], a: 2, why: W('“He likes playing football with his son.”', '“He likes playing football with his son.” (เขาชอบเล่นฟุตบอลกับลูกชาย)') }
        ]
      },
      {
        title: 'At the Market',
        text: 'On Saturday Lin goes to the market with her mother. They buy some fish, some rice and an apple. Lin wants a new hat, but the first hat is expensive. It is eighty dollars. They find another hat for thirty dollars. It is cheap and nice. Lin is happy. They go home by bus. Lin likes shopping with her mother. It is a nice Saturday.',
        textTh: 'วันเสาร์ลินไปตลาดกับแม่ พวกเขาซื้อปลา ข้าว และแอปเปิลหนึ่งผล ลินอยากได้หมวกใบใหม่ แต่หมวกใบแรกแพง ราคาแปดสิบดอลลาร์ พวกเขาเจอหมวกอีกใบราคาสามสิบดอลลาร์ ราคาถูกและสวย ลินมีความสุข พวกเขากลับบ้านด้วยรถบัส ลินชอบไปซื้อของกับแม่ เป็นวันเสาร์ที่ดี',
        gist: 'Lin and her mother buy food and a cheap hat at the market, then go home by bus.',
        questions: [
          { t: 'mc', q: 'Who does Lin go to the market with?', o: ['Her father', 'Her mother', 'Her friend', 'Her sister'], a: 1, why: W('“Lin goes to the market with her mother.”', '“Lin goes to the market with her mother.” (ลินไปตลาดกับแม่)') },
          { t: 'tf', q: 'The first hat is cheap.', a: false, why: W('“The first hat is expensive. It is eighty dollars.”', '“The first hat is expensive. It is eighty dollars.” (หมวกใบแรกแพง ราคาแปดสิบดอลลาร์)') },
          { t: 'mc', q: 'How much is the other hat?', o: ['Twenty dollars', 'Thirty dollars', 'Eighty dollars', 'Fifty dollars'], a: 1, why: W('“They find another hat for thirty dollars.”', '“They find another hat for thirty dollars.” (หมวกอีกใบราคาสามสิบดอลลาร์)') },
          { t: 'mc', q: 'How do they go home?', o: ['By bus', 'By car', 'On foot', 'By train'], a: 0, why: W('“They go home by bus.”', '“They go home by bus.” (พวกเขากลับบ้านด้วยรถบัส)') }
        ]
      },
      {
        title: 'A Rainy Sunday',
        text: 'Yesterday was Sunday. It was rainy and cold, so Ben stayed at home. He cleaned his room and he watched a movie. In the afternoon his friend Tom called him. Tom was at the park. He was not wearing a coat, and he was very cold! Today is Monday. It is sunny and hot. Ben is at school and Tom is at school, too.',
        textTh: 'เมื่อวานเป็นวันอาทิตย์ ฝนตกและหนาว เบนจึงอยู่บ้าน เขาทำความสะอาดห้องและดูหนัง ตอนบ่ายทอมเพื่อนของเขาโทรมา ทอมอยู่ที่สวนสาธารณะ เขาไม่ได้ใส่เสื้อโค้ท และเขาหนาวมาก! วันนี้เป็นวันจันทร์ แดดจัดและร้อน เบนอยู่ที่โรงเรียนและทอมก็อยู่ที่โรงเรียนด้วย',
        gist: 'Ben stayed at home on a rainy Sunday. Tom was cold at the park. Today is sunny.',
        questions: [
          { t: 'mc', q: 'What was the weather like yesterday?', o: ['Sunny and hot', 'Rainy and cold', 'Windy and hot', 'Cloudy and warm'], a: 1, why: W('“It was rainy and cold.”', '“It was rainy and cold.” (ฝนตกและหนาว)') },
          { t: 'mc', q: 'What did Ben do?', o: ['He played football', 'He cleaned his room and watched a movie', 'He visited Tom', 'He went to school'], a: 1, why: W('“He cleaned his room and he watched a movie.”', '“He cleaned his room and he watched a movie.” (เขาทำความสะอาดห้องและดูหนัง)') },
          { t: 'tf', q: 'Tom was at home yesterday.', a: false, why: W('“Tom was at the park.”', '“Tom was at the park.” (ทอมอยู่ที่สวนสาธารณะ)') },
          { t: 'mc', q: 'What is the weather like today?', o: ['Sunny and hot', 'Rainy and cold', 'Windy and cold', 'Cloudy and cold'], a: 0, why: W('“Today is Monday. It is sunny and hot.”', '“Today is Monday. It is sunny and hot.” (วันนี้วันจันทร์ แดดจัดและร้อน)') }
        ]
      },
      {
        title: 'The New Student',
        text: 'Mia is a new student. She is eleven years old. She is from China. She lives near the school with her parents and her brother. Her father is a doctor and her mother is a nurse. Mia likes reading and swimming. She can swim very fast. Today she is wearing a new shirt and a hat. She is happy at her new school.',
        textTh: 'มีย์เป็นนักเรียนใหม่ เธออายุสิบเอ็ดปี เธอมาจากประเทศจีน เธออาศัยอยู่ใกล้โรงเรียนกับพ่อแม่และพี่/น้องชาย พ่อของเธอเป็นหมอและแม่เป็นพยาบาล มีย์ชอบอ่านหนังสือและว่ายน้ำ เธอว่ายน้ำได้เร็วมาก วันนี้เธอใส่เสื้อตัวใหม่และหมวก เธอมีความสุขที่โรงเรียนใหม่',
        gist: 'Mia is a new student from China. Her parents are a doctor and a nurse. She likes swimming.',
        questions: [
          { t: 'mc', q: 'Where is Mia from?', o: ['Thailand', 'England', 'China', 'Japan'], a: 2, why: W('“She is from China.”', '“She is from China.” (เธอมาจากประเทศจีน)') },
          { t: 'mc', q: 'How old is Mia?', o: ['Nine', 'Ten', 'Eleven', 'Twelve'], a: 2, why: W('“She is eleven years old.”', '“She is eleven years old.” (เธออายุสิบเอ็ดปี)') },
          { t: 'tf', q: "Mia's mother is a doctor.", a: false, why: W('“Her father is a doctor and her mother is a nurse.”', '“Her father is a doctor and her mother is a nurse.” พ่อเป็นหมอ แม่เป็นพยาบาล') },
          { t: 'mc', q: 'What can Mia do very fast?', o: ['Read', 'Swim', 'Walk', 'Dance'], a: 1, why: W('“She can swim very fast.”', '“She can swim very fast.” (เธอว่ายน้ำได้เร็วมาก)') }
        ]
      }
    ],
    listening: [
      {
        title: 'Age and Phone Number',
        text: 'Anna: How old are you, Ben?\nBen: I am twenty-five. How old is your brother?\nAnna: He is thirty.\nBen: What is your phone number?\nAnna: It is two, five, eight, one, nine, six.\nBen: Two, five, eight, one, nine, six. Thank you.',
        textTh: 'แอนนา: เบน คุณอายุเท่าไหร่\nเบน: ฉันอายุยี่สิบห้า พี่/น้องชายของคุณอายุเท่าไหร่\nแอนนา: เขาอายุสามสิบ\nเบน: เบอร์โทรของคุณคืออะไร\nแอนนา: สอง ห้า แปด หนึ่ง เก้า หก\nเบน: สอง ห้า แปด หนึ่ง เก้า หก ขอบคุณ',
        gist: 'Ben is twenty-five. Anna’s brother is thirty. Anna gives her phone number.',
        questions: [
          { t: 'mc', q: 'How old is Ben?', o: ['Fifteen', 'Twenty-five', 'Thirty', 'Fifty'], a: 1, why: W('“I am twenty-five.”', '“I am twenty-five.” (ฉันอายุยี่สิบห้า)') },
          { t: 'mc', q: "How old is Anna's brother?", o: ['Thirteen', 'Twenty', 'Thirty', 'Forty'], a: 2, why: W('“He is thirty.”', '“He is thirty.” (เขาอายุสามสิบ)') },
          { t: 'mc', q: "What is Anna's phone number?", o: ['2 5 8 1 9 6', '2 5 8 1 6 9', '5 2 8 1 9 6', '2 8 5 1 9 6'], a: 0, why: W('Anna says: two, five, eight, one, nine, six.', 'แอนนาบอก: two, five, eight, one, nine, six = 2 5 8 1 9 6') },
          { t: 'tf', q: 'Ben says thank you at the end.', a: true, why: W('The last words are “Thank you.”', 'ประโยคสุดท้ายคือ “Thank you.”') }
        ]
      },
      {
        title: 'Lunch Time',
        text: 'Lisa: What time is lunch, Mum?\nMum: At twelve.\nLisa: What do we have?\nMum: We have some fish and some rice. Do you want any water?\nLisa: Yes, please. And I want an apple, too.\nMum: Sorry, we do not have any apples.',
        textTh: 'ลิซ่า: แม่คะ มื้อกลางวันกี่โมง\nแม่: เที่ยงจ้ะ\nลิซ่า: เรามีอะไรบ้างคะ\nแม่: เรามีปลากับข้าว ลูกอยากได้น้ำไหม\nลิซ่า: อยากได้ค่ะ และหนูอยากได้แอปเปิลด้วย\nแม่: ขอโทษนะ เราไม่มีแอปเปิลเลย',
        gist: 'Lunch is at twelve. There is fish, rice and water, but no apples.',
        questions: [
          { t: 'mc', q: 'What time is lunch?', o: ['At eleven', 'At twelve', 'At one', 'At two'], a: 1, why: W('Mum says “At twelve.”', 'แม่บอกว่า “At twelve.” (ตอนเที่ยง)') },
          { t: 'mc', q: 'What food do they have?', o: ['Fish and rice', 'Bread and eggs', 'Chicken and milk', 'Apples and tea'], a: 0, why: W('“We have some fish and some rice.”', '“We have some fish and some rice.” (เรามีปลากับข้าว)') },
          { t: 'tf', q: 'Lisa wants some water.', a: true, why: W('Lisa says “Yes, please.” to water.', 'ลิซ่าตอบ “Yes, please.” เมื่อถามเรื่องน้ำ') },
          { t: 'tf', q: 'They have some apples.', a: false, why: W('“We do not have any apples.”', '“We do not have any apples.” (เราไม่มีแอปเปิลเลย)') }
        ]
      },
      {
        title: 'Where Is the Station?',
        text: 'Tom: Excuse me, where is the station?\nWoman: Go straight on and turn right at the park.\nTom: Is it near?\nWoman: Yes, it is. You can walk there in five minutes.\nTom: Thank you very much.',
        textTh: 'ทอม: ขอโทษครับ สถานีอยู่ที่ไหน\nผู้หญิง: ตรงไปแล้วเลี้ยวขวาที่สวนสาธารณะ\nทอม: ใกล้ไหมครับ\nผู้หญิง: ใกล้ค่ะ เดินไปได้ใน 5 นาที\nทอม: ขอบคุณมากครับ',
        gist: 'Tom asks the way to the station. It is near: go straight and turn right at the park.',
        questions: [
          { t: 'mc', q: 'What does Tom look for?', o: ['The bank', 'The station', 'The market', 'The hospital'], a: 1, why: W('Tom asks “Where is the station?”', 'ทอมถามว่า “Where is the station?” (สถานีอยู่ที่ไหน)') },
          { t: 'mc', q: 'Where does Tom turn?', o: ['Left at the bank', 'Right at the park', 'Left at the market', 'Right at the shop'], a: 1, why: W('“Turn right at the park.”', '“Turn right at the park.” (เลี้ยวขวาที่สวนสาธารณะ)') },
          { t: 'tf', q: 'The station is far.', a: false, why: W('She says “Yes, it is” near. You can walk in five minutes.', 'เธอตอบว่าใกล้ และเดินได้ใน 5 นาที') },
          { t: 'mc', q: 'How long does Tom need to walk?', o: ['One minute', 'Five minutes', 'Ten minutes', 'Twenty minutes'], a: 1, why: W('“In five minutes.”', '“in five minutes” (ใน 5 นาที)') }
        ]
      },
      {
        title: 'After the Weekend',
        text: 'Mia: Hi, Ben. Were you at home on Sunday?\nBen: No, I was at the park with my friends. We played football and we were very tired.\nMia: I stayed at home. I cleaned the kitchen and I watched a movie.\nBen: Was it good?\nMia: Yes, it was.',
        textTh: 'มีย์: สวัสดีเบน วันอาทิตย์เธออยู่บ้านไหม\nเบน: ไม่ ฉันอยู่ที่สวนสาธารณะกับเพื่อนๆ เราเล่นฟุตบอลและเหนื่อยมาก\nมีย์: ฉันอยู่บ้าน ฉันทำความสะอาดห้องครัวและดูหนัง\nเบน: หนังดีไหม\nมีย์: ดีจ้ะ',
        gist: 'Ben was at the park and played football. Mia stayed at home and watched a movie.',
        questions: [
          { t: 'mc', q: 'Where was Ben on Sunday?', o: ['At home', 'At the park', 'At school', 'At the market'], a: 1, why: W('“I was at the park with my friends.”', '“I was at the park with my friends.” (ฉันอยู่ที่สวนสาธารณะกับเพื่อน)') },
          { t: 'mc', q: 'What did Ben do?', o: ['Played football', 'Cleaned the kitchen', 'Watched a movie', 'Visited his grandmother'], a: 0, why: W('“We played football.”', '“We played football.” (เราเล่นฟุตบอล)') },
          { t: 'tf', q: 'Mia was at the park.', a: false, why: W('“I stayed at home.” Mia stayed at home.', '“I stayed at home.” มีย์อยู่บ้าน') },
          { t: 'mc', q: 'What did Mia clean?', o: ['Her room', 'The kitchen', 'The garden', 'The car'], a: 1, why: W('“I cleaned the kitchen.”', '“I cleaned the kitchen.” (ฉันทำความสะอาดห้องครัว)') }
        ]
      }
    ],
    writing: [
      { k: 'fill', q: 'My sister ___ a nurse.', a: ['is'], why: W('“Sister” = she, so we use “is”.', 'sister = she จึงใช้ “is”') },
      { k: 'fill', q: 'I have ___ apple.', a: ['an'], why: W('“Apple” starts with a vowel sound: an apple.', '“apple” ขึ้นต้นด้วยเสียงสระ: an apple') },
      { k: 'fill', q: 'She ___ (wake) up at six.', a: ['wakes'], why: W('With “she” we add -s: wakes.', 'ประธาน “she” ต้องเติม -s: wakes') },
      { k: 'fill', q: 'There ___ a cat under the table.', a: ['is'], why: W('One cat = “There is”.', 'แมวหนึ่งตัว = “There is”') },
      { k: 'order', s: 'Do you have any bread?', th: 'คุณมีขนมปังไหม', why: W('Question: Do + you + have + any + food?', 'คำถาม: Do + you + have + any + อาหาร?') },
      { k: 'order', s: 'She watched a movie last night.', th: 'เมื่อคืนเธอดูหนัง', why: W('Subject + verb-ed + object + time.', 'ประธาน + กริยา-ed + กรรม + เวลา') },
      { k: 'translate', th: 'ฉันชอบอ่านหนังสือ', a: ['I like reading', 'I like reading books', 'I like reading a book'], why: W('ชอบ = like, อ่าน = reading (verb-ing after like).', 'ชอบ = like, อ่าน = reading (กริยา-ing หลัง like)') },
      { k: 'translate', th: 'ธนาคารอยู่ข้างสวนสาธารณะ', a: ['The bank is next to the park'], why: W('อยู่ข้าง = is next to.', 'อยู่ข้าง = is next to') }
    ],
    speaking: ['Hello, my name is Anna.', 'I wake up at six.', 'Can you help me?', 'How much is this bag?']
  };
})();
