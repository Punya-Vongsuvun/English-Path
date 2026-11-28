/* English Path — unit rules for the free writing check (see writingcheck.js).
   One entry per unit, only for units that have a pattern a rule can look for.
   Units that are not listed here get the universal checks only (capitals, end punctuation,
   "I", repeated words, sentence / word count asked by the task).
   need  = the learner should use it  -> "ok" line when found, a hint when not found
   avoid = a common slip              -> a hint only when found
   noCount = do not check sentence / word counts for this unit (the task has several parts)
   Phase 5 (free): A1 and A2 written first. B1 is next; B2–C2 stay on the universal checks. */
window.WRITING_RULES = window.WRITING_RULES || {};
(function () {
  const W = (en, th) => ({ en, th });
  const NUMW = 'zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred';
  const PAST = /\b(was|were|had|did|went|saw|ate|bought|met|took|made|came|got|gave|read|wrote|ran|drank|slept|sat|said|told|found|left|paid|swam|sang|began|knew|thought|felt|lost|won|spoke|drove|rode|flew|wore|heard|kept|sent|spent|stood|taught|woke|forgot|sold|built|brought|caught|fell|drew|chose|became|\w{3,}ed)\b/i;
  const IRREG = /\b(went|bought|ate|saw|had|did|made|took|came|got|gave|wrote|ran|drank|slept|sat|said|told|found|left|paid|swam|sang|began|knew|thought|met|read|felt|lost|won|spoke|drove|rode|flew|wore|heard|kept|sent|spent|stood|taught|woke|forgot|sold|built|brought|caught|fell|drew|chose|became)\b/i;
  const PERFECT = /\b(have|has|['’]ve)\s+(?:(?:never|ever|just|already|not|n['’]t|always)\s+)*(\w+ed|been|done|seen|gone|eaten|written|taken|had|made|met|read|lost|won|flown|driven|spoken|given|known|bought|brought|found|heard|kept|left|paid|sold|sent|told|thought|felt|got|begun|drunk|swum|sung|run|come|become|chosen|broken|forgotten|worn|slept|stood|taught|understood|built|caught|drawn|fallen|hidden|ridden|shown|stolen|thrown)\b/i;
  const SHORT_ADJ = 'big|small|cheap|fast|old|young|tall|long|short|large|hot|cold|nice|easy|fresh|cool|safe|slow|high|low|near|close|late|early|hard';
  /* a word ending in -ing that is really an -ing form (not bring, sing, ring, thing, morning…) */
  const ING = '(?!(?:bring|sing|ring|swing|sting|cling|fling|string|spring|wing|king|thing|during|morning|evening|ceiling|building)\\b)\\w{2,}ing';
  const BE_ING =/\b(am|is|are|['’]m|['’]s|['’]re)\s+(?:not\s+)?(?:\w+\s+)?\w+ing\b/i;

  /* a / an before the next word */
  const aAnSlip = text => {
    const w = text.toLowerCase().match(/[a-z']+/g) || [];
    for (let i = 0; i < w.length - 1; i++) {
      if (w[i] === 'a' && /^[aeiou]/.test(w[i + 1]) && !/^(uni|use|usu|one|eur|ubi|uti)/.test(w[i + 1])) return true;
      if (w[i] === 'an' && /^[bcdfghjklmnpqrstvwxyz]/.test(w[i + 1]) && !/^(hour|honest|honou?r|heir)/.test(w[i + 1])) return true;
    }
    return false;
  };

  const R = window.WRITING_RULES;

  /* Units with several parts: the word count in the task does not apply to the whole answer */
  R.c2u6 = { noCount: true };

  /* ---------------- A1 ---------------- */
  R.a1u1 = { need: [
    { test: /\b([Mm]y name(?: is|['’]s)|[Cc]all me)\s+\S+|\b(?:I am|I['’]m)\s+(?!a\b|an\b|from\b)[A-Z][a-z]+/, ok: W('You wrote your name.', 'คุณเขียนชื่อของคุณแล้ว'), hint: W('I could not find your name. Try “My name is …”.', 'ไม่พบชื่อของคุณ ลองเขียน “My name is …”') },
    { test: /\b(from|live in|lives in)\s+\S+/i, ok: W('You wrote where you are from.', 'คุณเขียนว่ามาจากที่ไหนแล้ว'), hint: W('I could not find where you are from. Try “I am from …”.', 'ไม่พบว่าคุณมาจากที่ไหน ลองเขียน “I am from …”') }
  ] };
  R.a1u2 = { need: [
    { test: /years?[\s-]*old|\bage\b|\bI(?: am|['’]m)\s+\d{1,3}\b/i, ok: W('You wrote your age.', 'คุณเขียนอายุแล้ว'), hint: W('I could not find your age. Try “I am … years old”.', 'ไม่พบอายุของคุณ ลองเขียน “I am … years old”') },
    { test: t => /(?:\d[\s-]?){6,}/.test(t) || new RegExp('\\b(?:' + NUMW + ')\\b(?:[\\s,.-]+(?:' + NUMW + ')\\b){4,}', 'i').test(t), ok: W('You wrote a phone number.', 'คุณเขียนเบอร์โทรแล้ว'), hint: W('I could not find a phone number (for example 081 234 5678).', 'ไม่พบเบอร์โทร (เช่น 081 234 5678)') }
  ] };
  R.a1u3 = { need: [
    { test: /\b(have|has)\b/i, ok: W('You used have or has.', 'คุณใช้ have หรือ has แล้ว'), hint: W('I could not find have or has. Try “I have …”.', 'ไม่พบ have หรือ has ลองเขียน “I have …”') },
    { test: /\bmy\b/i, ok: W('You used my.', 'คุณใช้ my แล้ว'), hint: W('I could not find “my”. Try “My mother …”.', 'ไม่พบ “my” ลองเขียน “My mother …”') }
  ], avoid: [
    { test: /\b(I|you|we|they)\s+has\b|\b(he|she|it)\s+have\b/i, hint: W('Check have / has: I have, he has.', 'ตรวจ have / has: I have, he has') }
  ] };
  R.a1u4 = { need: [
    { test: /\b(a|an)\s+[a-z]+/i, ok: W('You used a or an.', 'คุณใช้ a หรือ an แล้ว'), hint: W('I could not find a or an before a job. Try “a driver”, “an artist”.', 'ไม่พบ a หรือ an หน้าอาชีพ ลองเขียน “a driver”, “an artist”') }
  ], avoid: [
    { test: aAnSlip, hint: W('Check a / an: use “an” before a vowel sound (an artist), “a” before a consonant sound (a driver).', 'ตรวจ a / an: ใช้ “an” หน้าเสียงสระ (an artist) ใช้ “a” หน้าเสียงพยัญชนะ (a driver)') },
    { test: /\b(I\s+(is|are)|(he|she|it)\s+(am|are)|(you|we|they)\s+(am|is))\b/i, hint: W('Check am / is / are: I am, he is, they are.', 'ตรวจ am / is / are: I am, he is, they are') }
  ] };
  R.a1u5 = { need: [
    { test: /\bat\s+(\d{1,2}([:.]\d{2})?|noon|midnight|half past|quarter|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/i, ok: W('You wrote a time with “at”.', 'คุณเขียนเวลาด้วย “at” แล้ว'), hint: W('I could not find a time with “at”. Try “at seven”.', 'ไม่พบเวลาที่ใช้ “at” ลองเขียน “at seven”') }
  ], avoid: [
    { test: /\b(he|she)\s+(wake|have|go|start|eat|work|get|take|drink|read|play|watch|do|brush|leave|finish|study|sleep|cook)\b/i, hint: W('After he or she, add -s: she wakes, he goes.', 'หลัง he หรือ she เติม -s: she wakes, he goes') }
  ] };
  R.a1u6 = { need: [
    { test: /\bsome\b/i, ok: W('You used some.', 'คุณใช้ some แล้ว'), hint: W('I could not find “some”. Try “I have some rice.”', 'ไม่พบ “some” ลองเขียน “I have some rice.”') },
    { test: (t, s) => s.some(x => /\bany\b/i.test(x) && (/\?\s*$/.test(x) || /\b(not|n['’]t)\b/i.test(x))), ok: W('You used any in a question or with not.', 'คุณใช้ any ในคำถามหรือกับ not แล้ว'), hint: W('I could not find “any” in a question or with not. Try “Do you have any milk?”', 'ไม่พบ “any” ในคำถามหรือกับ not ลองเขียน “Do you have any milk?”') }
  ], avoid: [
    { test: (t, s) => s.some(x => /\bany\b/i.test(x) && !/\?\s*$/.test(x) && !/\b(not|n['’]t|no|never)\b/i.test(x)), hint: W('“Any” is usually for questions and with not. In a positive sentence use “some”.', '“any” ใช้ในคำถามและกับ not เป็นหลัก ประโยคบอกเล่าใช้ “some”') }
  ] };
  R.a1u7 = { need: [
    { test: /\bthere\s+(is|are)\b|\bthere['’]s\b/i, ok: W('You used there is / there are.', 'คุณใช้ there is / there are แล้ว'), hint: W('I could not find there is / there are. Try “There is a bed.”', 'ไม่พบ there is / there are ลองเขียน “There is a bed.”') },
    { test: /\b(in|on|under)\b/i, ok: W('You used in, on or under.', 'คุณใช้ in, on หรือ under แล้ว'), hint: W('I could not find in, on or under. Try “on the table”.', 'ไม่พบ in, on หรือ under ลองเขียน “on the table”') }
  ] };
  R.a1u8 = { need: [
    { test: /\b(this|that)\b/i, ok: W('You used this or that.', 'คุณใช้ this หรือ that แล้ว'), hint: W('I could not find this or that. Try “This shirt is cheap.”', 'ไม่พบ this หรือ that ลองเขียน “This shirt is cheap.”') },
    { test: /\$\s?\d|\b(dollars?|baht|euros?|pounds?|cents?|yen)\b/i, ok: W('You wrote a price.', 'คุณเขียนราคาแล้ว'), hint: W('I could not find a price. Try “It is fifty dollars.”', 'ไม่พบราคา ลองเขียน “It is fifty dollars.”') }
  ] };
  R.a1u9 = { need: [
    { test: new RegExp('\\blikes?\\s+' + ING + '\\b', 'i'), ok: W('You used like + -ing.', 'คุณใช้ like + -ing แล้ว'), hint: W('I could not find like + -ing. Try “I like reading.”', 'ไม่พบ like + -ing ลองเขียน “I like reading.”') },
    { test: /\b(always|sometimes|never|usually|often)\b/i, ok: W('You used a frequency word.', 'คุณใช้คำบอกความถี่แล้ว'), hint: W('I could not find always, sometimes or never.', 'ไม่พบ always, sometimes หรือ never') }
  ] };
  R.a1u10 = { need: [
    { test: BE_ING, ok: W('You used am / is / are + verb-ing.', 'คุณใช้ am / is / are + verb-ing แล้ว'), hint: W('I could not find am / is / are + verb-ing. Try “I am reading.”', 'ไม่พบ am / is / are + verb-ing ลองเขียน “I am reading.”') },
    { test: /\b(sunny|rain(?:y|ing)?|cloudy|windy|hot|cold|warm|cool|snow(?:y|ing)?|weather|foggy|stormy)\b/i, ok: W('You wrote about the weather.', 'คุณเขียนเกี่ยวกับอากาศแล้ว'), hint: W('I could not find a weather word (sunny, rainy, hot…).', 'ไม่พบคำเกี่ยวกับอากาศ (sunny, rainy, hot…)') }
  ] };
  R.a1u11 = { need: [
    { test: /\b(can|can['’]t|cannot)\b/i, ok: W('You used can.', 'คุณใช้ can แล้ว'), hint: W('I could not find “can”. Try “I can swim.”', 'ไม่พบ “can” ลองเขียน “I can swim.”') },
    { test: /\b(near|next to|opposite|behind|between|in front of|turn (left|right)|go straight|straight on|on the (left|right)|at the corner|across from)\b/i, ok: W('You wrote a place or a direction.', 'คุณเขียนสถานที่หรือทิศทางแล้ว'), hint: W('I could not find a place or direction (near, next to, turn left…).', 'ไม่พบสถานที่หรือทิศทาง (near, next to, turn left…)') }
  ], avoid: [
    { test: new RegExp('\\bcan\\s+to\\b|\\b(he|she|it)\\s+cans\\b|\\bcan\\s+' + ING + '\\b', 'i'), hint: W('After “can” use the base verb: I can swim (not “can swimming”).', 'หลัง “can” ใช้กริยาช่องเดียว: I can swim (ไม่ใช่ “can swimming”)') }
  ] };
  R.a1u12 = { need: [
    { test: PAST, ok: W('You used a past verb or was / were.', 'คุณใช้กริยาอดีตหรือ was / were แล้ว'), hint: W('I could not find a past verb. Try “I visited…” or “I was…”.', 'ไม่พบกริยาอดีต ลองเขียน “I visited…” หรือ “I was…”') },
    { test: /\b(last\s+(weekend|saturday|sunday|week|night)|yesterday|on\s+(saturday|sunday))\b/i, ok: W('You wrote about last weekend or yesterday.', 'คุณเขียนเกี่ยวกับสุดสัปดาห์ที่แล้วหรือเมื่อวานแล้ว'), hint: W('I could not find “last weekend” or “yesterday”.', 'ไม่พบ “last weekend” หรือ “yesterday”') }
  ] };

  /* ---------------- A2 ---------------- */
  R.a2u1 = { need: [
    { test: /\b(\w{3,}er|more\s+\w+|less\s+\w+|better|worse)\s+than\b/i, ok: W('You used a comparative adjective with than.', 'คุณใช้คำคุณศัพท์เปรียบเทียบกับ than แล้ว'), hint: W('I could not find a comparative with “than”. Try “bigger than”, “more expensive than”.', 'ไม่พบการเปรียบเทียบกับ “than” ลองเขียน “bigger than”, “more expensive than”') },
    { test: (t, s) => s.every(x => /\bthan\b/i.test(x)), ok: W('Every sentence has “than”.', 'ทุกประโยคมี “than”'), hint: W('The task asks for “than” in each sentence. Check each sentence.', 'โจทย์ให้ใช้ “than” ในทุกประโยค ตรวจทีละประโยค') }
  ], avoid: [
    { test: new RegExp('\\bmore\\s+\\w+er\\b|\\bmore\\s+(' + SHORT_ADJ + ')\\b', 'i'), hint: W('Short adjectives use -er (bigger, faster) — not “more big” or “more bigger”.', 'คำคุณศัพท์สั้นใช้ -er (bigger, faster) ไม่ใช่ “more big” หรือ “more bigger”') }
  ] };
  R.a2u2 = { need: [
    { test: PAST, ok: W('You used past simple verbs.', 'คุณใช้กริยาอดีตแล้ว'), hint: W('I could not find a past simple verb. Try “I went…”, “I visited…”.', 'ไม่พบกริยาอดีต ลองเขียน “I went…”, “I visited…”') },
    { test: IRREG, ok: W('You used an irregular verb.', 'คุณใช้กริยาไม่ปกติแล้ว'), hint: W('I could not find an irregular verb (went, ate, bought…).', 'ไม่พบกริยาไม่ปกติ (went, ate, bought…)') }
  ] };
  R.a2u3 = { need: [
    { test: /\b(was|were)\s+(?:not\s+|n['’]t\s+)?\w+ing\b/i, ok: W('You used was / were + verb-ing.', 'คุณใช้ was / were + verb-ing แล้ว'), hint: W('I could not find was / were + verb-ing. Try “I was having breakfast.”', 'ไม่พบ was / were + verb-ing ลองเขียน “I was having breakfast.”') },
    { test: /\b(when|while)\b/i, ok: W('You used when or while.', 'คุณใช้ when หรือ while แล้ว'), hint: W('I could not find “when” or “while”.', 'ไม่พบ “when” หรือ “while”') }
  ] };
  R.a2u4 = { need: [
    { test: /\bshould(n['’]t| not)?\b/i, ok: W('You used should or shouldn’t.', 'คุณใช้ should หรือ shouldn’t แล้ว'), hint: W('I could not find should or shouldn’t. Try “You should rest.”', 'ไม่พบ should หรือ shouldn’t ลองเขียน “You should rest.”') }
  ], avoid: [
    { test: new RegExp('\\bshould(n[\'’]t| not)?\\s+(to|' + ING + '|is|are|was|does|did)\\b', 'i'), hint: W('After should use the base verb: You should rest (not “should to rest”).', 'หลัง should ใช้กริยาช่องเดียว: You should rest (ไม่ใช่ “should to rest”)') }
  ] };
  R.a2u5 = { need: [
    { test: /\b(am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\b/i, ok: W('You used going to.', 'คุณใช้ going to แล้ว'), hint: W('I could not find going to. Try “I am going to visit…”.', 'ไม่พบ going to ลองเขียน “I am going to visit…”') },
    { test: /\b(will|won['’]t|['’]ll|probably|maybe)\b/i, ok: W('You used will or probably.', 'คุณใช้ will หรือ probably แล้ว'), hint: W('I could not find will or probably.', 'ไม่พบ will หรือ probably') }
  ], avoid: [
    { test: new RegExp('\\bwill\\s+(to|' + ING + ')\\b', 'i'), hint: W('After will use the base verb: I will go (not “will to go”).', 'หลัง will ใช้กริยาช่องเดียว: I will go (ไม่ใช่ “will to go”)') }
  ] };
  R.a2u6 = { need: [
    { test: /\b(I['’]d like|I would like|could (we|I) have|can (we|I) have|may I have)\b/i, ok: W('You used I’d like or Could we have.', 'คุณใช้ I’d like หรือ Could we have แล้ว'), hint: W('I could not find I’d like or Could we have.', 'ไม่พบ I’d like หรือ Could we have') },
    { test: /\bplease\b/i, ok: W('You used please.', 'คุณใช้ please แล้ว'), hint: W('I could not find “please”.', 'ไม่พบ “please”') }
  ] };
  R.a2u7 = { need: [
    { test: PERFECT, ok: W('You used have / has + past participle.', 'คุณใช้ have / has + past participle แล้ว'), hint: W('I could not find have / has + past participle. Try “I have visited…”.', 'ไม่พบ have / has + past participle ลองเขียน “I have visited…”') },
    { test: /\b(never|ever)\b/i, ok: W('You used never or ever.', 'คุณใช้ never หรือ ever แล้ว'), hint: W('I could not find never or ever.', 'ไม่พบ never หรือ ever') }
  ], avoid: [
    { test: /\b(have|has)\s+(went|saw|ate|did|took|came|wrote|bought)\b/i, hint: W('After have / has use the past participle: have gone, have seen, have eaten.', 'หลัง have / has ใช้ past participle: have gone, have seen, have eaten') }
  ] };
  R.a2u8 = { need: [
    { test: /\bthe\s+(\w{3,}est|most\s+\w+|best|worst|least\s+\w+|furthest|farthest)\b/i, ok: W('You used the + a superlative.', 'คุณใช้ the + superlative แล้ว'), hint: W('I could not find the + superlative. Try “the biggest”, “the most expensive”.', 'ไม่พบ the + superlative ลองเขียน “the biggest”, “the most expensive”') }
  ], avoid: [
    { test: new RegExp('\\bmost\\s+\\w+(?:er|est)\\b|\\b(most|more)\\s+(' + SHORT_ADJ + ')\\b', 'i'), hint: W('Short adjectives use -est (biggest, cheapest); long ones use most (most expensive).', 'คำคุณศัพท์สั้นใช้ -est (biggest, cheapest) คำยาวใช้ most (most expensive)') }
  ] };
  R.a2u9 = { need: [
    { test: /\b(just|already|yet)\b/i, ok: W('You used just, already or yet.', 'คุณใช้ just, already หรือ yet แล้ว'), hint: W('I could not find just, already or yet.', 'ไม่พบ just, already หรือ yet') },
    { test: PERFECT, ok: W('You used have / has + past participle.', 'คุณใช้ have / has + past participle แล้ว'), hint: W('I could not find have / has + past participle. Try “I have just finished…”.', 'ไม่พบ have / has + past participle ลองเขียน “I have just finished…”') }
  ] };
  R.a2u10 = { need: [
    { test: /\b(will|won['’]t|['’]ll)\b/i, ok: W('You used will.', 'คุณใช้ will แล้ว'), hint: W('I could not find “will” for something sure.', 'ไม่พบ “will” สำหรับสิ่งที่แน่นอน') },
    { test: /\bmight\b/i, ok: W('You used might.', 'คุณใช้ might แล้ว'), hint: W('I could not find “might” for something possible.', 'ไม่พบ “might” สำหรับสิ่งที่เป็นไปได้') }
  ], avoid: [
    { test: new RegExp('\\bmight\\s+(to|' + ING + '|will)\\b', 'i'), hint: W('After might use the base verb: it might rain (not “might to rain”).', 'หลัง might ใช้กริยาช่องเดียว: it might rain (ไม่ใช่ “might to rain”)') }
  ] };
  R.a2u11 = { need: [
    { test: /\bif\s+\w+/i, ok: W('You used if.', 'คุณใช้ if แล้ว'), hint: W('I could not find “if”. Try “If I walk to school, …”.', 'ไม่พบ “if” ลองเขียน “If I walk to school, …”') },
    { test: /\b(will|won['’]t|['’]ll)\s+(?:not\s+)?(?!to\b)[a-z]+/i, ok: W('You used will + a base verb in the result.', 'คุณใช้ will + กริยาช่องเดียวในส่วนผลลัพธ์แล้ว'), hint: W('I could not find will + a base verb. Try “…, I will walk.”', 'ไม่พบ will + กริยาช่องเดียว ลองเขียน “…, I will walk.”') }
  ], avoid: [
    { test: /\bif\s+[^,.!?]*?\b(will|won['’]t|['’]ll)\b/i, hint: W('Use the present simple after “if” (If I walk…), and “will” in the other part.', 'หลัง “if” ใช้ present simple (If I walk…) และใช้ “will” ในอีกส่วน') }
  ] };
  R.a2u12 = { need: [
    { test: /\b(excited|bored|tired|interested|surprised|worried|confused|pleased|relaxed|annoyed|frightened|amazed|disappointed|embarrassed|scared|shocked|satisfied|delighted|exhausted|fascinated|thrilled|terrified|puzzled|upset|depressed|stressed|inspired|moved|touched)\b/i, ok: W('You used an -ed adjective (how you felt).', 'คุณใช้คำคุณศัพท์ -ed (ความรู้สึกของคุณ) แล้ว'), hint: W('I could not find an -ed adjective such as tired, excited or bored. If you used another one, that is fine.', 'ไม่พบคำคุณศัพท์ -ed เช่น tired, excited หรือ bored ถ้าคุณใช้คำอื่นก็ไม่เป็นไร') },
    { test: /\b(exciting|boring|tiring|interesting|surprising|worrying|confusing|pleasing|relaxing|annoying|frightening|amazing|disappointing|embarrassing|shocking|satisfying|exhausting|fascinating|thrilling|terrifying|puzzling|depressing|inspiring|moving|touching)\b/i, ok: W('You used an -ing adjective (the thing).', 'คุณใช้คำคุณศัพท์ -ing (สิ่งที่ทำให้รู้สึก) แล้ว'), hint: W('I could not find an -ing adjective such as exciting, boring or amazing. If you used another one, that is fine.', 'ไม่พบคำคุณศัพท์ -ing เช่น exciting, boring หรือ amazing ถ้าคุณใช้คำอื่นก็ไม่เป็นไร') },
    { test: /\b(because|so)\b/i, ok: W('You used because or so.', 'คุณใช้ because หรือ so แล้ว'), hint: W('I could not find because or so.', 'ไม่พบ because หรือ so') }
  ] };
})();
