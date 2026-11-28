/* English Path — Level A1 content (Phase 2a: Units 1–3)
   Units 4–12 are listed as "soon" and arrive in Phase 2b.
   Vocab word:  w = word, th = Thai meaning, en = short English meaning, e = emoji/text icon,
                ex = example sentence (must contain the word), exTh = Thai translation of the example
   Listening/Reading: text = what is read aloud / shown, textTh = Thai translation, gist = English summary
   Questions: { t:'mc', q, o:[options], a:indexOfCorrect }  or  { t:'tf', q, a:true|false } */
window.LEVEL_DATA = window.LEVEL_DATA || {};
window.LEVEL_DATA.A1 = {
  units: [
    /* ---------------- Unit 1 ---------------- */
    {
      id: 'a1u1', title: 'Hello & Introductions', grammar: 'to be, I / you / he',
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
          { t: 'mc', q: "What is the girl's name?", o: ['Anna', 'Tom', 'Amy', 'Kate'], a: 0 },
          { t: 'tf', q: 'Tom is a student.', a: true },
          { t: 'tf', q: 'Anna is a student.', a: false },
          { t: 'mc', q: "What is Anna's job?", o: ['Student', 'Teacher', 'Doctor', 'Driver'], a: 1 },
          { t: 'mc', q: 'How does Tom say hello?', o: ['Hi', 'Goodbye', 'Sorry', 'Please'], a: 0 }
        ],
        dictation: ['My name is Anna.', 'Nice to meet you.']
      },
      reading: {
        title: 'My School Friends',
        text: 'Hello! My name is Mia. I am from Thailand. I am a student. My teacher is Mr. Brown. He is from England. He is very nice. My friend is Lin. She is a student, too. She is from China. We are in the same class. We are friends. We like our school very much. We say hello in the morning and goodbye in the afternoon.',
        textTh: 'สวัสดี ฉันชื่อเมีย ฉันมาจากประเทศไทย ฉันเป็นนักเรียน ครูของฉันคือคุณบราวน์ เขามาจากประเทศอังกฤษ เขาใจดีมาก เพื่อนของฉันชื่อลิน เธอเป็นนักเรียนเหมือนกัน เธอมาจากประเทศจีน เราอยู่ห้องเรียนเดียวกัน เราเป็นเพื่อนกัน เราชอบโรงเรียนของเรามาก เราพูดสวัสดีตอนเช้าและลาก่อนตอนบ่าย',
        gist: 'Mia is a student from Thailand. Her teacher Mr. Brown is from England, and her friend Lin is from China.',
        tip: {
          en: 'Use am / is / are with a name, a job or a place: I am, you are, he / she is. Example: I am a student. She is a teacher.',
          th: 'ใช้ am / is / are กับชื่อ อาชีพ หรือสถานที่: I am, you are, he / she is เช่น I am a student. (ฉันเป็นนักเรียน) She is a teacher. (เธอเป็นครู)'
        },
        questions: [
          { t: 'mc', q: 'Where is Mia from?', o: ['Thailand', 'England', 'China', 'Japan'], a: 0 },
          { t: 'tf', q: 'Mr. Brown is a student.', a: false },
          { t: 'mc', q: 'Where is Lin from?', o: ['Thailand', 'England', 'China', 'America'], a: 2 },
          { t: 'tf', q: 'Mia and Lin are friends.', a: true },
          { t: 'mc', q: 'Who is very nice?', o: ['Mr. Brown', 'Lin', 'Mia', 'The class'], a: 0 }
        ]
      },
      writing: {
        fills: [
          { q: 'I ___ a student.', a: ['am'] },
          { q: 'She ___ my friend.', a: ['is'] },
          { q: 'You ___ my teacher.', a: ['are'] },
          { q: 'He ___ from England.', a: ['is'] }
        ],
        orders: [
          { s: 'My name is Tom.', th: 'ฉันชื่อทอม' },
          { s: 'She is from China.', th: 'เธอมาจากประเทศจีน' }
        ],
        translate: [
          { th: 'ฉันเป็นนักเรียน', a: ['I am a student', "I'm a student"] },
          { th: 'เขาเป็นครู', a: ['He is a teacher', "He's a teacher"] }
        ],
        free: {
          prompt: { en: 'Write 2–3 sentences to introduce yourself. Say your name and where you are from.', th: 'เขียน 2–3 ประโยคแนะนำตัวเอง บอกชื่อและบอกว่าคุณมาจากที่ไหน' },
          sample: 'Hello! My name is Mali. I am from Thailand. I am a student.',
          checklist: [
            { en: 'I wrote my name.', th: 'ฉันเขียนชื่อของฉัน' },
            { en: 'I wrote where I am from.', th: 'ฉันเขียนว่าฉันมาจากที่ไหน' },
            { en: 'Every sentence starts with a capital letter.', th: 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่' },
            { en: 'Every sentence ends with a full stop.', th: 'ทุกประโยคจบด้วยจุด' }
          ]
        }
      },
      speaking: {
        sentences: ['Hello, my name is Anna.', 'Nice to meet you.', 'I am a student.', 'I am from Thailand.', 'Thank you, goodbye!'],
        question: { q: 'What is your name?', sample: 'My name is Mali.' }
      }
    },

    /* ---------------- Unit 2 ---------------- */
    {
      id: 'a1u2', title: 'Numbers, Age & Phone', grammar: 'numbers 1–100',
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
          { t: 'mc', q: 'How old is Amy?', o: ['Ten', 'Twenty', 'Thirty', 'Fifty'], a: 1 },
          { t: 'mc', q: 'How old is Ben?', o: ['Ten', 'Twenty', 'Thirty', 'Fifty'], a: 2 },
          { t: 'tf', q: "Amy's phone number starts with zero.", a: true },
          { t: 'tf', q: 'Ben is ten years old.', a: false },
          { t: 'mc', q: 'What does Ben ask first?', o: ['What is your name?', 'What is your phone number?', 'Where are you from?', 'How old are you?'], a: 1 }
        ],
        dictation: ['I am twenty years old.', 'What is your phone number?']
      },
      reading: {
        title: 'My Friend Tom',
        text: "This is my friend Tom. He is ten years old. His phone number is zero eight nine, one two three, four five six seven. His phone is new. He is in class five. There are thirty students in his class. Numbers are easy for Tom. He knows the numbers from one to one hundred! His teacher is happy. Tom is a good student.",
        textTh: 'นี่คือทอม เพื่อนของฉัน เขาอายุสิบปี เบอร์โทรของเขาคือ ศูนย์แปดเก้า หนึ่งสองสาม สี่ห้าหกเจ็ด โทรศัพท์ของเขาใหม่ เขาอยู่ชั้นห้า มีนักเรียนสามสิบคนในห้องของเขา ตัวเลขเป็นเรื่องง่ายสำหรับทอม เขารู้จักตัวเลขตั้งแต่หนึ่งถึงหนึ่งร้อย ครูของเขามีความสุข ทอมเป็นนักเรียนที่ดี',
        gist: 'Tom is ten. His phone is new and he is in a class of thirty students. He knows numbers up to one hundred.',
        tip: {
          en: 'Numbers 13–19 end in -teen (thirteen, fourteen). Tens end in -ty (twenty, thirty). Ask age with “How old are you?” and answer “I am ten (years old).”',
          th: 'เลข 13–19 ลงท้ายด้วย -teen (thirteen, fourteen) เลขสิบๆ ลงท้ายด้วย -ty (twenty, thirty) ถามอายุว่า “How old are you?” ตอบว่า “I am ten (years old).”'
        },
        questions: [
          { t: 'mc', q: 'How old is Tom?', o: ['Ten', 'Twelve', 'Twenty', 'Thirty'], a: 0 },
          { t: 'tf', q: "Tom's phone is old.", a: false },
          { t: 'mc', q: 'What class is Tom in?', o: ['Class one', 'Class five', 'Class ten', 'Class thirty'], a: 1 },
          { t: 'mc', q: 'How many students are in his class?', o: ['Five', 'Ten', 'Thirty', 'One hundred'], a: 2 },
          { t: 'tf', q: 'Numbers are easy for Tom.', a: true }
        ]
      },
      writing: {
        fills: [
          { q: 'How ___ are you?', a: ['old'] },
          { q: 'I am twelve ___ old.', a: ['years'] },
          { q: 'What is your phone ___?', a: ['number'] },
          { q: 'Ten and ten is ___.', a: ['twenty'] }
        ],
        orders: [
          { s: 'How old are you?', th: 'คุณอายุเท่าไร' },
          { s: 'I am twenty years old.', th: 'ฉันอายุยี่สิบปี' }
        ],
        translate: [
          { th: 'ฉันอายุสิบปี', a: ['I am ten years old', "I'm ten years old", 'I am ten'] },
          { th: 'เขาอายุสามสิบปี', a: ['He is thirty years old', "He's thirty years old", 'He is thirty'] }
        ],
        free: {
          prompt: { en: 'Write about yourself: your age and a phone number (you can make one up).', th: 'เขียนเกี่ยวกับตัวคุณ: อายุและเบอร์โทร (จะแต่งเบอร์ขึ้นมาก็ได้)' },
          sample: 'I am twelve years old. My phone number is zero eight one, two three four, five six seven eight.',
          checklist: [
            { en: 'I wrote my age.', th: 'ฉันเขียนอายุของฉัน' },
            { en: 'I wrote a phone number.', th: 'ฉันเขียนเบอร์โทร' },
            { en: 'Every sentence starts with a capital letter.', th: 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่' },
            { en: 'Every sentence ends with a full stop.', th: 'ทุกประโยคจบด้วยจุด' }
          ]
        }
      },
      speaking: {
        sentences: ['How old are you?', 'I am ten years old.', 'My phone number is zero eight one.', 'Twenty, thirty, fifty, one hundred.', 'Thank you very much.'],
        question: { q: 'How old are you?', sample: 'I am twelve years old.' }
      }
    },

    /* ---------------- Unit 3 ---------------- */
    {
      id: 'a1u3', title: 'My Family', grammar: 'have / has, my / your',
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
          { t: 'mc', q: 'Who is Anna?', o: ["Mia's mother", "Mia's sister", "Mia's teacher", "Mia's friend"], a: 0 },
          { t: 'tf', q: "Mia's father is a teacher.", a: true },
          { t: 'mc', q: 'How many brothers does Mia have?', o: ['None', 'One', 'Two', 'Three'], a: 1 },
          { t: 'tf', q: "Mia's sister is ten.", a: false },
          { t: 'mc', q: 'What does Tom say about the family?', o: ['It is a big family.', 'It is a small family.', 'It is an old family.', 'It is a new family.'], a: 0 }
        ],
        dictation: ['I have one brother.', 'This is my mother.']
      },
      reading: {
        title: "Ben's Family",
        text: 'My name is Ben. I have a big family. My father is a driver and my mother is a nurse. I have one sister and two brothers. My sister is twelve. My brothers are eight and five. My grandmother has a small house. She has a cat. We go to see her on Sunday. We eat dinner together. We are very happy. I love my family.',
        textTh: 'ฉันชื่อเบน ฉันมีครอบครัวใหญ่ พ่อของฉันเป็นคนขับรถ และแม่ของฉันเป็นพยาบาล ฉันมีพี่สาวหนึ่งคนและน้องชายสองคน พี่สาวของฉันอายุสิบสองปี น้องชายของฉันอายุแปดขวบและห้าขวบ ยายของฉันมีบ้านหลังเล็ก ยายมีแมวหนึ่งตัว เราไปหายายวันอาทิตย์ เรากินอาหารเย็นด้วยกัน เรามีความสุขมาก ฉันรักครอบครัวของฉัน',
        gist: 'Ben has a big family: his parents, one sister and two brothers. They visit his grandmother on Sundays.',
        tip: {
          en: 'Use have with I, you, we, they. Use has with he, she, it. I have a sister. She has a brother. my = belongs to me, your = belongs to you: my mother, your father.',
          th: 'ใช้ have กับ I, you, we, they และใช้ has กับ he, she, it เช่น I have a sister. (ฉันมีพี่สาว) She has a brother. (เธอมีพี่ชาย) my = ของฉัน, your = ของคุณ เช่น my mother (แม่ของฉัน) your father (พ่อของคุณ)'
        },
        questions: [
          { t: 'mc', q: "What is Ben's father's job?", o: ['Teacher', 'Nurse', 'Driver', 'Student'], a: 2 },
          { t: 'mc', q: 'How many brothers does Ben have?', o: ['One', 'Two', 'Three', 'Five'], a: 1 },
          { t: 'tf', q: "Ben's sister is twelve.", a: true },
          { t: 'tf', q: "Ben's grandfather has a cat.", a: false },
          { t: 'mc', q: "When does Ben's family see his grandmother?", o: ['On Monday', 'On Friday', 'On Sunday', 'On Saturday'], a: 2 }
        ]
      },
      writing: {
        fills: [
          { q: 'I ___ one sister.', a: ['have'] },
          { q: 'She ___ a big family.', a: ['has'] },
          { q: 'I love ___ family.', a: ['my'] },
          { q: 'You have a brother. ___ brother is ten.', a: ['your'] }
        ],
        orders: [
          { s: 'I have one brother.', th: 'ฉันมีพี่ชายหรือน้องชายหนึ่งคน' },
          { s: 'She has a big family.', th: 'เธอมีครอบครัวใหญ่' }
        ],
        translate: [
          { th: 'ฉันมีพี่สาวหนึ่งคน', a: ['I have one sister', 'I have a sister'] },
          { th: 'พ่อของฉันเป็นครู', a: ['My father is a teacher', 'My father is teacher'] }
        ],
        free: {
          prompt: { en: 'Write 3 sentences about your family.', th: 'เขียน 3 ประโยคเกี่ยวกับครอบครัวของคุณ' },
          sample: 'I have a big family. I have one brother and one sister. My mother is a teacher.',
          checklist: [
            { en: 'I used have or has.', th: 'ฉันใช้ have หรือ has' },
            { en: 'I used my.', th: 'ฉันใช้ my' },
            { en: 'Every sentence starts with a capital letter.', th: 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่' },
            { en: 'Every sentence ends with a full stop.', th: 'ทุกประโยคจบด้วยจุด' }
          ]
        }
      },
      speaking: {
        sentences: ['This is my family.', 'I have one brother.', 'My mother is a teacher.', 'She has a big family.', 'I love my family.'],
        question: { q: 'Do you have a brother or a sister?', sample: 'Yes, I have one sister.' }
      }
    },

    /* ---------------- Units 4–12 (coming in Phase 2b) ---------------- */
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
