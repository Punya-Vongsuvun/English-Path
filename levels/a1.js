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
              W('0–10: zero, one, two, three, four, five, six, seven, eight, nine, ten.', '0–10: zero, one, two, three, four, five, six, seven, eight, nine, ten'),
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
          { w: 'fifty', th: 'ห้าสิบ', en: 'the number 50', e: '50', ex: 'This book is fifty baht.', exTh: 'หนังสือเล่มนี้ห้าสิบบาท' },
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

      /* ================= Units 4–12 (coming in Phase 2b) ================= */
      { id: 'a1u4', soon: true, title: 'Jobs', grammar: 'a / an' },
      { id: 'a1u5', soon: true, title: 'Daily Routine', grammar: 'present simple, telling the time' },
      { id: 'a1u6', soon: true, title: 'Food & Drinks', grammar: 'some / any' },
      { id: 'a1u7', soon: true, title: 'My Home', grammar: 'there is / are, in / on / under' },
      { id: 'a1u8', soon: true, title: 'Shopping & Prices', grammar: 'this / that, How much' },
      { id: 'a1u9', soon: true, title: 'Free Time', grammar: 'like + -ing, always / never' },
      { id: 'a1u10', soon: true, title: 'Weather & Clothes', grammar: 'present continuous' },
      { id: 'a1u11', soon: true, title: 'Around Town', grammar: 'can, directions (Turn left)' },
      { id: 'a1u12', soon: true, title: 'Last Weekend', grammar: 'was / were, past simple (regular)' }
    ]
  };
})();
