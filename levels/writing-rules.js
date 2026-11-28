/* English Path — unit rules for the free writing check (see writingcheck.js).
   One entry per unit, only for units that have a pattern a rule can look for.
   Units that are not listed here get the universal checks only (capitals, end punctuation,
   "I", repeated words, sentence / word count asked by the task).
   need  = the learner should use it  -> "ok" line when found, a hint when not found
   avoid = a common slip              -> a hint only when found
   noCount = do not check sentence / word counts for this unit (the task has several parts)
   Phase 5 (free): A1, A2 and B1 have unit rules; B2–C2 stay on the universal checks. */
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
    { test: /\b(have|has)\s+(went|saw|ate|did|took|came|wrote)\b/i, hint: W('After have / has use the past participle: have gone, have seen, have eaten.', 'หลัง have / has ใช้ past participle: have gone, have seen, have eaten') }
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

  /* ---------------- B1 ---------------- */
  /* past participles (irregular ones listed; regular ones end in -ed) */
  const PP = '(?:\\w{3,}ed|been|done|seen|gone|eaten|written|taken|had|made|met|read|lost|won|flown|driven|spoken|given|known|bought|brought|found|heard|kept|left|paid|sold|sent|told|thought|felt|got|begun|drunk|swum|sung|run|come|become|chosen|broken|forgotten|worn|slept|stood|taught|understood|built|caught|drawn|fallen|hidden|ridden|shown|stolen|thrown|grown|spread|set|put|cut|hurt|held|meant|lent|led|shut|hit|fed|sat)';
  const BE = '(?:am|is|are|was|were|be|been|being|[\'’]m|[\'’]s|[\'’]re)';
  /* how many times a pattern is found in the text */
  const count = (re, t) => (t.match(new RegExp(re.source, 'gi')) || []).length;
  const TIME_PAST = /\b(yesterday|last\s+(?:week|month|year|night|summer|winter|spring|autumn|weekend|time|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|\w+\s+ago|in\s+(?:19|20)\d\d)\b/i;
  /* simple-past forms that are NOT the past participle (left, lost, met, bought, got… are correct after have / had, so they are not listed) */
  const WRONG_PP = '(?:went|saw|ate|did|took|came|wrote|gave|forgot|drank|swam|began|spoke|drove|rode|flew|wore|chose|broke|stole|threw|drew|fell|hid|knew|grew|ran|sang)';

  R.b1u1 = { need: [
    { test: t => count(PERFECT, t) >= 2, ok: W('You used the present perfect at least twice.', 'คุณใช้ present perfect อย่างน้อย 2 ประโยคแล้ว'), hint: W('I could not find two sentences with have / has + past participle. Try “I have visited…”, “I have never tried…”.', 'ไม่พบประโยค have / has + past participle ครบ 2 ประโยค ลองเขียน “I have visited…”, “I have never tried…”') },
    { test: TIME_PAST, ok: W('You used the past simple with a finished time.', 'คุณใช้ past simple กับเวลาที่จบแล้ว'), hint: W('I could not find a finished time (last year, two years ago, in 2020). Use it with the past simple.', 'ไม่พบเวลาที่จบแล้ว (last year, two years ago, in 2020) ใช้คู่กับ past simple') }
  ], avoid: [
    { test: (t, s) => s.some(x => PERFECT.test(x) && !/\bsince\b/i.test(x) && TIME_PAST.test(x)), hint: W('Do not use the present perfect with a finished time (last year, ago). Use the past simple: “I went there last year.”', 'ไม่ใช้ present perfect กับเวลาที่จบแล้ว (last year, ago) ให้ใช้ past simple: “I went there last year.”') },
    { test: new RegExp('\\b(have|has|[\'’]ve)\\s+' + WRONG_PP + '\\b', 'i'), hint: W('After have / has use the past participle: have gone, have seen, have eaten.', 'หลัง have / has ใช้ past participle: have gone, have seen, have eaten') }
  ] };
  /* "used to" meaning a past habit (not "am used to") */
  const BE_USED = /\b(am|is|are|was|were|get|gets|getting|got|become|becoming|became|[\'’]m|[\'’]s|[\'’]re)\s+(?:not\s+|still\s+|slowly\s+|already\s+|now\s+|finally\s+|really\s+)?used\s+to\b/gi;
  R.b1u2 = { need: [
    { test: t => count(/\bused?\s+to\s+(?!(?:the|a|an|my|your|his|her|our|their)\b)[a-z]+/, t.replace(BE_USED, ' ')) >= 2, ok: W('You used “used to” + a base verb at least twice.', 'คุณใช้ “used to” + กริยาช่องเดียวอย่างน้อย 2 ครั้งแล้ว'), hint: W('I could not find “used to” + a base verb twice. Try “I used to live…”.', 'ไม่พบ “used to” + กริยาช่องเดียวครบ 2 ครั้ง ลองเขียน “I used to live…”') },
    { test: /\b(now|these days|nowadays|at the moment|today)\b/i, ok: W('You wrote about the present.', 'คุณเขียนเกี่ยวกับปัจจุบันแล้ว'), hint: W('I could not find “now” or “these days” for the present.', 'ไม่พบ “now” หรือ “these days” สำหรับปัจจุบัน') },
    { test: t => new RegExp('\\b(?:am|is|are|was|were|get|gets|getting|got|become|becoming|became|[\'’]m|[\'’]s|[\'’]re)\\s+(?:not\\s+|still\\s+|slowly\\s+|already\\s+|now\\s+|finally\\s+|really\\s+)?used\\s+to\\b', 'i').test(t), ok: W('You used “be / get used to”.', 'คุณใช้ “be / get used to” แล้ว'), hint: W('I could not find “be / get used to”. Try “I am getting used to the traffic.”', 'ไม่พบ “be / get used to” ลองเขียน “I am getting used to the traffic.”') }
  ], avoid: [
    { test: new RegExp('\\bdidn[\'’]t\\s+used\\s+to\\b|\\bI\\s+use\\s+to\\b|\\bwe\\s+use\\s+to\\b|\\bdid\\s+(?:\\w+\\s+)?used\\s+to\\b', 'i'), hint: W('Write “used to” (with -d) for the past. After did / didn’t use “use to”: I didn’t use to like it.', 'ในอดีตเขียน “used to” (มี -d) แต่หลัง did / didn’t ใช้ “use to”: I didn’t use to like it') },
    { test: t => new RegExp('\\bused\\s+to\\s+' + ING + '\\b', 'i').test(t.replace(BE_USED, ' ')), hint: W('For a past habit use “used to” + base verb: I used to walk (not “used to walking”). For “be used to” use -ing.', 'นิสัยในอดีตใช้ “used to” + กริยาช่องเดียว: I used to walk (ไม่ใช่ “used to walking”) ส่วน “be used to” ตามด้วย -ing') }
  ] };
  R.b1u3 = { need: [
    { test: t => count(new RegExp('\\b(?:had|[\'’]d)\\s+(?:(?:already|never|not|just|ever|only|n[\'’]t)\\s+)*' + PP + '\\b'), t) >= 2, ok: W('You used the past perfect at least twice.', 'คุณใช้ past perfect อย่างน้อย 2 ครั้งแล้ว'), hint: W('I could not find had + past participle twice. Try “The train had already left.”', 'ไม่พบ had + past participle ครบ 2 ครั้ง ลองเขียน “The train had already left.”') },
    { test: /\b(already|before|after|by the time|until|as soon as|when|just)\b/i, ok: W('You used a time word.', 'คุณใช้คำบอกเวลาแล้ว'), hint: W('I could not find a time word (already, before, after, by the time).', 'ไม่พบคำบอกเวลา (already, before, after, by the time)') }
  ], avoid: [
    { test: new RegExp('\\bhad\\s+' + WRONG_PP + '\\b', 'i'), hint: W('After “had” use the past participle: had gone, had seen, had forgotten.', 'หลัง “had” ใช้ past participle: had gone, had seen, had forgotten') }
  ] };
  R.b1u4 = { need: [
    { test: t => count(new RegExp('\\b(?:have|has|[\'’]ve)\\s+(?:(?:not|never|just|n[\'’]t|really|also)\\s+)*been\\s+' + ING + '\\b'), t) >= 3, ok: W('You used “have / has been” + verb-ing at least three times.', 'คุณใช้ “have / has been” + verb-ing อย่างน้อย 3 ครั้งแล้ว'), hint: W('I could not find “have been” + verb-ing three times. Try “I have been walking every day.”', 'ไม่พบ “have been” + verb-ing ครบ 3 ครั้ง ลองเขียน “I have been walking every day.”') },
    { test: /\b(for|since)\b/i, ok: W('You used for or since.', 'คุณใช้ for หรือ since แล้ว'), hint: W('I could not find “for” or “since”. Try “for two months”, “since June”.', 'ไม่พบ “for” หรือ “since” ลองเขียน “for two months”, “since June”') }
  ], avoid: [
    { test: new RegExp('\\b(have|has)\\s+been\\s+(?!' + ING + '\\b)(go|eat|walk|do|play|run|swim|drink|sleep|study|work|try|exercise|cook|read|learn|make|take)\\b', 'i'), hint: W('After “have been” add -ing: I have been walking (not “have been walk”).', 'หลัง “have been” เติม -ing: I have been walking (ไม่ใช่ “have been walk”)') },
    { test: /\bsince\s+(?:\d+|a|an|one|two|three|four|five|six|seven|several|many|few)\s+(?:days?|weeks?|months?|years?|hours?|minutes?)\b|\bfor\s+(?:last\s+\w+|yesterday|(?:19|20)\d\d|(?:january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b)/i, hint: W('Use “for” with a length of time (for two months) and “since” with a starting point (since June).', 'ใช้ “for” กับช่วงเวลา (for two months) และ “since” กับจุดเริ่มต้น (since June)') }
  ] };
  R.b1u5 = { need: [
    { test: /\b(must|have\s+to|has\s+to|had\s+to|need\s+to|needs\s+to)\b/i, ok: W('You used must or have to.', 'คุณใช้ must หรือ have to แล้ว'), hint: W('I could not find must or have to for a rule.', 'ไม่พบ must หรือ have to สำหรับกฎ') },
    { test: /\b(mustn['’]t|must\s+not|not\s+allowed\s+to|isn['’]t\s+allowed\s+to|aren['’]t\s+allowed\s+to|can['’]t|cannot|can\s+not|not\s+permitted)\b/i, ok: W('You wrote something that is not allowed.', 'คุณเขียนสิ่งที่ห้ามทำแล้ว'), hint: W('I could not find something forbidden. Try “You mustn’t…” or “not allowed to”.', 'ไม่พบสิ่งที่ห้ามทำ ลองเขียน “You mustn’t…” หรือ “not allowed to”') },
    { test: /\b(don['’]t|doesn['’]t|do\s+not|does\s+not|needn['’]t)\s+(have\s+to|need\s+to)\b|\bneedn['’]t\b/i, ok: W('You wrote something that is not necessary.', 'คุณเขียนสิ่งที่ไม่จำเป็นแล้ว'), hint: W('I could not find “don’t have to” for something not necessary.', 'ไม่พบ “don’t have to” สำหรับสิ่งที่ไม่จำเป็น') }
  ], avoid: [
    { test: new RegExp('\\bmust(?:n[\'’]t|\\s+not)?\\s+(to|' + ING + ')\\b|\\b(?:don[\'’]t|doesn[\'’]t|didn[\'’]t)\\s+must\\b|\\bmusts\\b', 'i'), hint: W('After must / mustn’t use the base verb: You must wear a hat (not “must to wear”).', 'หลัง must / mustn’t ใช้กริยาช่องเดียว: You must wear a hat (ไม่ใช่ “must to wear”)') },
    { test: /\b(he|she|it)\s+have\s+to\b|\b(I|you|we|they)\s+has\s+to\b/i, hint: W('Check have to / has to: she has to, they have to.', 'ตรวจ have to / has to: she has to, they have to') }
  ] };
  const GER = 'enjoy|enjoys|enjoyed|finish|finishes|finished|avoid|avoids|avoided|mind|minds|practi[sc]e|practi[sc]es|practi[sc]ed|keep|keeps|kept|suggest|suggests|suggested|imagine|imagines|imagined|consider|considers|considered|miss|misses|missed|give\\s+up|gave\\s+up';
  R.b1u6 = { need: [
    { test: new RegExp('\\b(?:' + GER + ')\\s+(?:not\\s+|never\\s+)?' + ING + '\\b', 'i'), ok: W('You used a verb + -ing.', 'คุณใช้กริยา + -ing แล้ว'), hint: W('I could not find a verb + -ing. Try “I enjoy learning…”.', 'ไม่พบกริยา + -ing ลองเขียน “I enjoy learning…”') },
    { test: /\b(?:hop|plann?|want|decid|need|expect|manag|promis|agre|offer|refus|afford|choos|wish|learn)\w*\s+(?:not\s+)?to\s+[a-z]+|\b(?:would\s+like|[\'’]d\s+like)\s+to\s+[a-z]+/i, ok: W('You used a verb + to + verb.', 'คุณใช้กริยา + to + กริยา แล้ว'), hint: W('I could not find a verb + to. Try “I hope to travel.”, “I plan to take…”.', 'ไม่พบกริยา + to ลองเขียน “I hope to travel.”, “I plan to take…”') },
    { test: new RegExp('\\b(?:about|of|in|at|for|by|without|before|after|on|from|forward\\s+to)\\s+' + ING + '\\b', 'i'), ok: W('You used -ing after a preposition.', 'คุณใช้ -ing หลัง preposition แล้ว'), hint: W('I could not find -ing after a preposition. Try “interested in learning”, “by practising”.', 'ไม่พบ -ing หลัง preposition ลองเขียน “interested in learning”, “by practising”') }
  ], avoid: [
    { test: new RegExp('\\b(?:' + GER + ')\\s+to\\s+[a-z]', 'i'), hint: W('After enjoy, finish, avoid, mind use -ing: I enjoy learning (not “enjoy to learn”).', 'หลัง enjoy, finish, avoid, mind ใช้ -ing: I enjoy learning (ไม่ใช่ “enjoy to learn”)') },
    { test: new RegExp('\\b(?:hope|hopes|hoped|plan|plans|planned|want|wants|wanted|decide|decides|decided|expect|expects|expected|promise|promised|agree|agreed)\\s+' + ING + '\\b', 'i'), hint: W('After hope, plan, want, decide use to + verb: I hope to travel (not “hope travelling”).', 'หลัง hope, plan, want, decide ใช้ to + กริยา: I hope to travel (ไม่ใช่ “hope travelling”)') }
  ] };
  R.b1u7 = { need: [
    { test: t => count(new RegExp('\\b' + BE + '\\s+(?:(?:not|also|usually|often|always|never|still|already|just|widely|then|first|n[\'’]t)\\s+)*' + PP + '\\b'), t) >= 3, ok: W('You used the passive at least three times.', 'คุณใช้ passive อย่างน้อย 3 ครั้งแล้ว'), hint: W('I could not find three passive verbs (be + past participle). Try “Rice is grown…”, “Photos are shared…”.', 'ไม่พบ passive ครบ 3 ครั้ง (be + past participle) ลองเขียน “Rice is grown…”, “Photos are shared…”') },
    { test: /\bby\s+[a-z]+/i, ok: W('You used “by” + a person or group.', 'คุณใช้ “by” + คนหรือกลุ่มคนแล้ว'), hint: W('I could not find “by” + a person. Try “read by millions of people”.', 'ไม่พบ “by” + คน ลองเขียน “read by millions of people”') }
  ], avoid: [
    { test: /\b(is|are|was|were)\s+(make|write|build|use|give|send|show|take|grow|sell|print|publish|share|create|post|watch|see|produce|find|buy|sing|play|teach|speak)\b/i, hint: W('After is / are / was / were use the past participle: is made, was written, are shared.', 'หลัง is / are / was / were ใช้ past participle: is made, was written, are shared') },
    { test: /\b(is|are|was|were)\s+(happened|occurred|appeared|arrived|died|existed|became|came|went)\b/i, hint: W('Verbs like happen, arrive and die have no passive form. Say “It happened.”, not “It was happened.”', 'กริยาอย่าง happen, arrive, die ใช้ passive ไม่ได้ ให้พูดว่า “It happened.” ไม่ใช่ “It was happened.”') }
  ] };
  /* the "if" part of each sentence, up to the comma */
  const ifParts = s => s.map(x => (x.match(/\bif\b[^,.!?]*/gi) || [])).flat();
  R.b1u8 = { need: [
    { test: t => ifParts([t]).filter(x => PAST.test(x)).length >= 2, ok: W('You used “if” + past simple at least twice.', 'คุณใช้ “if” + past simple อย่างน้อย 2 ครั้งแล้ว'), hint: W('I could not find “if” + past simple twice. Try “If I had a lot of money, …”.', 'ไม่พบ “if” + past simple ครบ 2 ครั้ง ลองเขียน “If I had a lot of money, …”') },
    { test: /\b(would|wouldn['’]t)\s+(?:(?:not|also|definitely|probably|never|just|really|still)\s+)*(?!have\b)[a-z]+|[\'’]d\s+(?!have\b)[a-z]+/i, ok: W('You used would + a base verb.', 'คุณใช้ would + กริยาช่องเดียวแล้ว'), hint: W('I could not find would + a base verb. Try “…, I would buy a house.”', 'ไม่พบ would + กริยาช่องเดียว ลองเขียน “…, I would buy a house.”') },
    { test: /\bif\s+(?:\w+\s+)?were\b/i, ok: W('You used “were” after “if”.', 'คุณใช้ “were” หลัง “if” แล้ว'), hint: W('I could not find “if … were”. For an imaginary situation, “were” is the standard form: “If I were rich, …”, “If I were you, …”.', 'ไม่พบ “if … were” สำหรับสถานการณ์สมมติ รูปมาตรฐานคือ “were”: “If I were rich, …”, “If I were you, …”') }
  ], avoid: [
    { test: t => ifParts([t]).some(x => /\b(would|wouldn['’]t|will|won['’]t)\b|['’]ll\b/i.test(x)), hint: W('Do not use would or will in the “if” part. Use the past simple: “If I had money, I would…”.', 'ในส่วน “if” ไม่ใช้ would หรือ will ให้ใช้ past simple: “If I had money, I would…”') },
    { test: new RegExp('\\bwould\\s+(?:not\\s+)?(?:went|bought|ate|saw|had|did|made|took|came|got|gave|wrote|to|' + ING + ')\\b', 'i'), hint: W('After would use the base verb: I would buy (not “would bought” or “would to buy”).', 'หลัง would ใช้กริยาช่องเดียว: I would buy (ไม่ใช่ “would bought” หรือ “would to buy”)') }
  ] };
  R.b1u9 = { need: [
    { test: /\bwho\s+[a-z]+/i, ok: W('You used “who” for a person.', 'คุณใช้ “who” กับคนแล้ว'), hint: W('I could not find a relative clause with “who” for a person. Try “a volunteer who helps…”.', 'ไม่พบประโยคย่อยด้วย “who” สำหรับคน ลองเขียน “a volunteer who helps…”') },
    { test: /\bwhich\s+[a-z]+|\bthat\s+(?:is|are|was|were|has|have|had|can|will|helps?|I|we|you|they|he|she|people|\w+s)\b/i, ok: W('You used “which” or “that” for a thing.', 'คุณใช้ “which” หรือ “that” กับสิ่งของแล้ว'), hint: W('I could not find “which” or “that” for a thing. Try “a map that helps…”.', 'ไม่พบ “which” หรือ “that” สำหรับสิ่งของ ลองเขียน “a map that helps…”') },
    { test: /\bwhere\s+[a-z]+/i, ok: W('You used “where” for a place.', 'คุณใช้ “where” กับสถานที่แล้ว'), hint: W('I could not find “where” for a place. Try “a place where people can study”.', 'ไม่พบ “where” สำหรับสถานที่ ลองเขียน “a place where people can study”') }
  ], avoid: [
    { test: /\b(book|map|place|thing|car|house|city|library|shop|market|park|restaurant|school|club|centre|center|garden|building|street)\s+who\b/i, hint: W('Use “which” or “that” for things and places, “who” for people.', 'ใช้ “which” หรือ “that” กับสิ่งของและสถานที่ ใช้ “who” กับคน') },
    { test: /\b(man|woman|person|people|friend|teacher|neighbour|neighbor|volunteer|doctor|student|boy|girl|child|children|manager|member|members)\s+which\b/i, hint: W('Use “who” (or “that”) for people, not “which”.', 'ใช้ “who” (หรือ “that”) กับคน ไม่ใช่ “which”') }
  ] };
  R.b1u10 = { need: [
    { test: /\benough\b/i, ok: W('You used enough.', 'คุณใช้ enough แล้ว'), hint: W('I could not find “enough”. Try “enough soup for six people”.', 'ไม่พบ “enough” ลองเขียน “enough soup for six people”') },
    { test: /\btoo\b/i, ok: W('You used too.', 'คุณใช้ too แล้ว'), hint: W('I could not find “too”. Try “too much salt”, “too spicy”.', 'ไม่พบ “too” ลองเขียน “too much salt”, “too spicy”') }
  ], avoid: [
    { test: /\benough\s+(?:big|hot|spicy|large|small|sweet|salty|cold|warm|old|good|fresh|sour|ripe|cheap|tasty|strong|long|tall|fast|late|early|soft|hard)\b/i, hint: W('After an adjective put “enough” after it: hot enough (not “enough hot”). Before a noun it comes first: enough soup.', 'กับคำคุณศัพท์ ให้ “enough” อยู่หลังคำนั้น: hot enough (ไม่ใช่ “enough hot”) แต่ก่อนคำนามมาก่อน: enough soup') },
    { test: /\b(?:too|so)\s+much\s+(?:people|eggs|vegetables|cookies|friends|dishes|spices|onions|potatoes|apples|noodles|tomatoes|peppers|plates|things|bananas|carrots|beans)\b|\b(?:too|so)\s+many\s+(?:salt|sugar|water|rice|food|soup|oil|pepper|spice|meat|bread|milk|cheese|sauce|money|time|chilli|chili)\b/i, hint: W('Use “many” with countable nouns (many eggs) and “much” with uncountable nouns (much salt).', 'ใช้ “many” กับนามนับได้ (many eggs) และ “much” กับนามนับไม่ได้ (much salt)') },
    { test: /\ba\s+few\s+(?:salt|sugar|water|rice|soup|oil|food|bread|cheese|sauce|meat|pepper|milk)\b/i, hint: W('Use “a little” with uncountable nouns (a little water) and “a few” with countable nouns (a few eggs).', 'ใช้ “a little” กับนามนับไม่ได้ (a little water) และ “a few” กับนามนับได้ (a few eggs)') },
    { test: /\bsuch\s+(?:good|big|great|delicious|spicy|hot|nice|tasty|bad)\s*[.,!?]|\bso\s+(?:good|great|delicious|nice|tasty)\s+(?:a\s+)?(?:meal|dish|soup|food|day|evening|time|dinner|lunch|party)\b/i, hint: W('Use “such” before a noun (such a good meal) and “so” before an adjective alone (so good).', 'ใช้ “such” หน้าคำนาม (such a good meal) และ “so” หน้าคำคุณศัพท์เดี่ยว ๆ (so good)') }
  ] };
  R.b1u11 = { need: [
    { test: /\b(said|says|told|explained|announced|added|mentioned|reported|claimed|promised|confirmed|decided)\b/i, ok: W('You wrote a reported statement.', 'คุณเขียนคำพูดที่เล่าต่อแล้ว'), hint: W('I could not find a reported statement. Try “The organiser said the park was wet.”', 'ไม่พบคำพูดที่เล่าต่อ ลองเขียน “The organiser said the park was wet.”') },
    { test: /\b(asked|wanted\s+to\s+know|wondered|told\s+\w+\s+to|invited\s+\w+\s+to|reminded\s+\w+\s+to|warned\s+\w+\s+(?:not\s+)?to|begged|requested)\b/i, ok: W('You wrote a reported question or request.', 'คุณเขียนคำถามหรือคำขอที่เล่าต่อแล้ว'), hint: W('I could not find a reported question or request. Try “She asked runners to arrive by nine.”', 'ไม่พบคำถามหรือคำขอที่เล่าต่อ ลองเขียน “She asked runners to arrive by nine.”') }
  ], avoid: [
    { test: /\bsaid\s+(?:me|him|her|us|them|you)\b/i, hint: W('Use “told” with a person (told me) and “said” without one (said that…).', 'ใช้ “told” กับคน (told me) และ “said” โดยไม่มีคน (said that…)') },
    { test: /\btold\s+that\b/i, hint: W('After “told” add a person: She told me that… (or use “said that”).', 'หลัง “told” ต้องมีคน: She told me that… (หรือใช้ “said that”)') },
    { test: /\basked\s+(?:\w+\s+)?(?:what|where|when|why|how|who|which)\s+(?:do|does|did)\b/i, hint: W('In a reported question use statement word order: She asked where the shop was (not “where did the shop be”).', 'คำถามที่เล่าต่อใช้ลำดับคำแบบประโยคบอกเล่า: She asked where the shop was') }
  ] };
  R.b1u12 = { need: [
    { test: /\b(am|is|are|['’]m|['’]s|['’]re)\s+(?:not\s+)?going\s+to\b|\b(?:intend|plan|hope|aim)\w*\s+to\b/i, ok: W('You wrote an intention.', 'คุณเขียนความตั้งใจแล้ว'), hint: W('I could not find an intention. Try “I am going to read a book.”', 'ไม่พบความตั้งใจ ลองเขียน “I am going to read a book.”') },
    { test: new RegExp('\\b(?:am|is|are|[\'’]m|[\'’]s|[\'’]re)\\s+(?:not\\s+)?(?!going\\b)' + ING + '\\b', 'i'), ok: W('You wrote an arrangement (am / is / are + verb-ing).', 'คุณเขียนการนัดหมายแล้ว (am / is / are + verb-ing)'), hint: W('I could not find an arrangement. Try “I am meeting a friend on Tuesday.”', 'ไม่พบการนัดหมาย ลองเขียน “I am meeting a friend on Tuesday.”') },
    { test: /\b(might|may|could|probably|perhaps|maybe|possibly)\b/i, ok: W('You wrote something that might change.', 'คุณเขียนสิ่งที่อาจเปลี่ยนแล้ว'), hint: W('I could not find something possible. Try “It might take longer.”', 'ไม่พบสิ่งที่เป็นไปได้ ลองเขียน “It might take longer.”') }
  ], avoid: [
    { test: new RegExp('\\b(?:might|may)\\s+(?:not\\s+)?(?:to|will|' + ING + ')\\b', 'i'), hint: W('After might / may use the base verb: it might rain (not “might to rain”).', 'หลัง might / may ใช้กริยาช่องเดียว: it might rain (ไม่ใช่ “might to rain”)') },
    { test: new RegExp('\\bgoing\\s+to\\s+' + ING + '\\b|\\bwill\\s+going\\b', 'i'), hint: W('After “going to” use the base verb: I am going to read. Do not mix will and going to.', 'หลัง “going to” ใช้กริยาช่องเดียว: I am going to read และไม่ใช้ will ปนกับ going to') }
  ] };

  /* ---------------- B2 ----------------
     Only units whose grammar a rule can see (narrative tenses, reporting verbs, passive, third / mixed
     conditionals, wish, modals of deduction, non-defining clauses, clefts, causative).
     Units about meaning, audience or argument (3, 9, 12) use the universal checks only. */
  const MOD = '(?:would|could|might|may|must|should|can[\'’]t|cannot|couldn[\'’]t|wouldn[\'’]t|mightn[\'’]t)';
  const HAD_PP = new RegExp('\\b(?:had(?:n[\'’]t)?|[\'’]d)\\s+(?:(?:not|never|just|already|n[\'’]t|only)\\s+)*' + PP + '\\b', 'i');
  const MODAL_HAVE_PP = new RegExp('\\b(?:would|could|might|wouldn[\'’]t|couldn[\'’]t|mightn[\'’]t)\\s+(?:(?:not|never|also|definitely|probably)\\s+)*have\\s+' + PP + '\\b|[\'’]d\\s+have\\s+' + PP + '\\b', 'i');
  const MODAL_BASE = new RegExp('\\b(?:would|could|might|wouldn[\'’]t|couldn[\'’]t|mightn[\'’]t)\\s+(?:(?:not|never|also|definitely|probably)\\s+)*(?!have\\s+' + PP + '\\b)[a-z]+|[\'’]d\\s+(?!have\\s+' + PP + '\\b)[a-z]+', 'i');
  const REPORTING = /\b(said|says|told|asked|confirmed|offered|explained|announced|added|suggested|mentioned|promised|agreed|denied|admitted|warned|claimed|reported|insisted|apologi[sz]ed|replied|answered|complained|recommended|reminded|invited|refused|thought|believed|argued)\b/gi;

  R.b2u1 = { need: [
    { test: /\b(?:was|were)\s+(?:not\s+|n['’]t\s+)?\w{2,}ing\b/i, ok: W('You used the past continuous to set the scene.', 'คุณใช้ past continuous เพื่อวางฉากแล้ว'), hint: W('I could not find the past continuous (was / were + verb-ing). Try “She was waiting for a bus.”', 'ไม่พบ past continuous (was / were + verb-ing) ลองเขียน “She was waiting for a bus.”') },
    { test: HAD_PP, ok: W('You used the past perfect for something earlier.', 'คุณใช้ past perfect กับเหตุการณ์ที่เกิดก่อนแล้ว'), hint: W('I could not find the past perfect (had + past participle). Try “She had already called a friend.”', 'ไม่พบ past perfect (had + past participle) ลองเขียน “She had already called a friend.”') }
  ], avoid: [
    { test: new RegExp('\\bhad\\s+' + WRONG_PP + '\\b', 'i'), hint: W('After “had” use the past participle: had gone, had seen, had forgotten.', 'หลัง “had” ใช้ past participle: had gone, had seen, had forgotten') }
  ] };
  R.b2u2 = { need: [
    { test: t => new Set((t.match(REPORTING) || []).map(x => x.toLowerCase())).size >= 3 || (t.match(REPORTING) || []).length >= 3, ok: W('You used at least three reporting verbs.', 'คุณใช้ reporting verb อย่างน้อย 3 ตัวแล้ว'), hint: W('I could not find three reporting verbs (said, confirmed, asked, offered…).', 'ไม่พบ reporting verb ครบ 3 ตัว (said, confirmed, asked, offered…)') }
  ], avoid: [
    { test: /\basked\s+(?:\w+\s+)?(?:what|where|when|why|how|who|which)\s+(?:do|does|did)\b/i, hint: W('In a reported question use statement word order: She asked where the shop was (not “where did the shop be”).', 'คำถามที่เล่าต่อใช้ลำดับคำแบบประโยคบอกเล่า: She asked where the shop was') },
    { test: /\bsuggest(?:s|ed)?\s+to\s+[a-z]/i, hint: W('After “suggest” use -ing or that: She suggested making a sign (not “suggested to make”).', 'หลัง “suggest” ใช้ -ing หรือ that: She suggested making a sign (ไม่ใช่ “suggested to make”)') },
    { test: new RegExp('\\b(?:promis|agre|offer|refus|threaten)\\w*\\s+' + ING + '\\b', 'i'), hint: W('After promise, agree, offer, refuse use to + verb: He offered to make one (not “offered making”).', 'หลัง promise, agree, offer, refuse ใช้ to + กริยา: He offered to make one (ไม่ใช่ “offered making”)') },
    { test: /\bsaid\s+(?:me|him|her|us|them|you)\b/i, hint: W('Use “told” with a person (told me) and “said” without one (said that…).', 'ใช้ “told” กับคน (told me) และ “said” โดยไม่มีคน (said that…)') }
  ] };
  R.b2u4 = { need: [
    { test: new RegExp('\\b' + BE + '\\s+(?:(?:not|also|now|already|formally|officially|n[\'’]t)\\s+)*' + PP + '\\b', 'i'), ok: W('You used a passive form to report a decision.', 'คุณใช้ passive รายงานการตัดสินใจแล้ว'), hint: W('I could not find a passive form. Try “A new time has been approved.”', 'ไม่พบ passive ลองเขียน “A new time has been approved.”') },
    { test: /\bit\s+(?:is|was)\s+(?:hoped|expected|thought|believed|said|understood|reported|planned|agreed)\s+that\b|\b(?:is|are)\s+(?:expected|hoped|likely|thought|believed|planned|due|supposed|scheduled)\s+to\b/i, ok: W('You reported an expectation (“It is hoped that…”, “is expected to…”).', 'คุณรายงานสิ่งที่คาดหวังแล้ว (“It is hoped that…”, “is expected to…”)'), hint: W('I could not find an expectation. Try “It is hoped that…” or “… is expected to …”.', 'ไม่พบสิ่งที่คาดหวัง ลองเขียน “It is hoped that…” หรือ “… is expected to …”') },
    { test: new RegExp('\\b(?:will|would|can|could|should|must|may|might|shall|needs?\\s+to|have\\s+to|has\\s+to|ought\\s+to)\\s+(?:(?:also|then|still|not|first)\\s+)*be\\s+' + PP + '\\b', 'i'), ok: W('You used a modal passive (will be…, should be…).', 'คุณใช้ modal passive แล้ว (will be…, should be…)'), hint: W('I could not find a modal passive. Try “Feedback should be collected.”', 'ไม่พบ modal passive ลองเขียน “Feedback should be collected.”') }
  ], avoid: [
    { test: /\b(?:will|would|can|could|should|must|may|might)\s+be\s+(?:make|do|check|collect|hold|send|give|take|approve|agree|improve|build|change|finish|complete|decide|open|close)\b/i, hint: W('After “will be / should be” use the past participle: will be made, should be collected.', 'หลัง “will be / should be” ใช้ past participle: will be made, should be collected') },
    { test: /\b(?:has|have|had)\s+be\s+\w+ed\b|\b(?:has|have|had)\s+been\s+(?:approve|agree|decide|make|collect|build|change|hold|send|give|take|check)\b/i, hint: W('The present perfect passive is has / have been + past participle: has been approved.', 'present perfect passive คือ has / have been + past participle: has been approved') }
  ] };
  R.b2u5 = { need: [
    { test: t => ifParts([t]).filter(x => HAD_PP.test(x)).length >= 2, ok: W('You used “if + had + past participle” at least twice.', 'คุณใช้ “if + had + past participle” อย่างน้อย 2 ครั้งแล้ว'), hint: W('I could not find “if + had + past participle” twice. Try “If we had checked the schedule, …”.', 'ไม่พบ “if + had + past participle” ครบ 2 ครั้ง ลองเขียน “If we had checked the schedule, …”') },
    { test: t => count(MODAL_HAVE_PP, t) >= 2, ok: W('You used would / could / might have + past participle twice.', 'คุณใช้ would / could / might have + past participle ครบ 2 ครั้งแล้ว'), hint: W('I could not find would / could / might have + past participle twice. Try “we would have left earlier”.', 'ไม่พบ would / could / might have + past participle ครบ 2 ครั้ง ลองเขียน “we would have left earlier”') }
  ], avoid: [
    { test: t => ifParts([t]).some(x => /\bwould\b/i.test(x)), hint: W('Do not use “would” in the if-clause. Use “if + had + past participle”: If we had left earlier, we would have…', 'ในส่วน if ไม่ใช้ “would” ให้ใช้ “if + had + past participle”: If we had left earlier, we would have…') },
    { test: new RegExp('\\bwould\\s+(?:not\\s+)?had\\b|\\b(?:would|could|might)\\s+(?:not\\s+)?have\\s+' + WRONG_PP + '\\b', 'i'), hint: W('After would / could / might have use the past participle: would have gone (not “would have went”).', 'หลัง would / could / might have ใช้ past participle: would have gone (ไม่ใช่ “would have went”)') },
    { test: new RegExp('\\bif\\s+(?:\\w+\\s+)?had\\s+(?:go|see|eat|do|take|come|write|buy|get|give|leave|forget|check|ask|know|call|find|miss|catch|book)\\b', 'i'), hint: W('After “had” use the past participle: If we had checked (not “had check”).', 'หลัง “had” ใช้ past participle: If we had checked (ไม่ใช่ “had check”)') }
  ] };
  /* mixed conditional: if + had + participle with a present result, or a present / past-simple if with a “would have” result */
  const mixedCond = (t, s) => s.some(x => {
    const m = x.match(/\bif\b([^,.!?]*),\s*([^.!?]*)/i);
    if (!m) return false;
    const A = m[1], B = m[2], aPerf = HAD_PP.test(A), aPast = !aPerf && PAST.test(A);
    return (aPerf && MODAL_BASE.test(B) && !MODAL_HAVE_PP.test(B)) || (aPast && MODAL_HAVE_PP.test(B));
  });
  R.b2u6 = { need: [
    { test: /\bwish(?:es)?\b|\bif only\b/i, ok: W('You wrote a wish.', 'คุณเขียนความปรารถนาแล้ว'), hint: W('I could not find a wish. Try “I wish our games night were closer.”', 'ไม่พบความปรารถนา ลองเขียน “I wish our games night were closer.”') },
    { test: new RegExp('\\bwish(?:es|ed)?\\s+(?:\\w+\\s+){0,3}?(?:had(?:n[\'’]t)?|[\'’]d)\\s+(?:not\\s+)?' + PP + '\\b|\\bif only\\s+(?:\\w+\\s*)?(?:had(?:n[\'’]t)?|[\'’]d)\\s+(?:not\\s+)?' + PP + '\\b|\\bregret(?:s|ted)?\\b|\\bshould(?:n[\'’]t)?\\s+have\\s+' + PP + '\\b', 'i'), ok: W('You wrote a past regret (wish / if only + had + past participle, or “I regret…”).', 'คุณเขียนความเสียดายในอดีตแล้ว (wish / if only + had + past participle)'), hint: W('I could not find a past regret. Try “If only we had asked earlier.”', 'ไม่พบความเสียดายในอดีต ลองเขียน “If only we had asked earlier.”') },
    { test: mixedCond, ok: W('You wrote a mixed conditional (past cause, present result).', 'คุณเขียน mixed conditional แล้ว (เหตุในอดีต ผลในปัจจุบัน)'), hint: W('I could not find a mixed conditional. Try “If we had checked the timetable, we would have more people now.”', 'ไม่พบ mixed conditional ลองเขียน “If we had checked the timetable, we would have more people now.”') }
  ], avoid: [
    { test: /\bwish(?:es|ed)?\s+(?:I|we|you|they|he|she|it)\s+(?:am|is|are|can|will|have|has|do|does|know|go|live|get)\b|\bwish(?:es|ed)?\s+(?:[a-z'’-]+\s+){1,4}?(?:am|is|are|can|will|has|do|does)\b/i, hint: W('After “wish” use a past form for the present: I wish I knew (not “I wish I know”).', 'หลัง “wish” ใช้รูปอดีตสำหรับปัจจุบัน: I wish I knew (ไม่ใช่ “I wish I know”)') },
    { test: /\bwish(?:es|ed)?\s+(?:\w+\s+)?(?:would|could)\s+have\b/i, hint: W('For a past regret use had + past participle: I wish I had asked (not “would have asked”).', 'ความเสียดายในอดีตใช้ had + past participle: I wish I had asked (ไม่ใช่ “would have asked”)') }
  ] };
  R.b2u7 = { need: [
    { test: new RegExp('\\bmust\\s+have\\s+' + PP + '\\b', 'i'), ok: W('You used “must have” for a strong deduction.', 'คุณใช้ “must have” สำหรับการสรุปที่มั่นใจมากแล้ว'), hint: W('I could not find “must have” + past participle. Try “someone must have returned it.”', 'ไม่พบ “must have” + past participle ลองเขียน “someone must have returned it.”') },
    { test: new RegExp('\\b(?:might|may|could)\\s+have\\s+' + PP + '\\b', 'i'), ok: W('You used “might have” for a possibility.', 'คุณใช้ “might have” สำหรับความเป็นไปได้แล้ว'), hint: W('I could not find “might have” + past participle. Try “she might have taken it.”', 'ไม่พบ “might have” + past participle ลองเขียน “she might have taken it.”') },
    { test: new RegExp('\\b(?:can[\'’]t|cannot|can\\s+not|couldn[\'’]t)\\s+have\\s+' + PP + '\\b', 'i'), ok: W('You used “can’t have” for something impossible.', 'คุณใช้ “can’t have” สำหรับสิ่งที่เป็นไปไม่ได้แล้ว'), hint: W('I could not find “can’t have” + past participle. Try “it can’t have stayed in the bag.”', 'ไม่พบ “can’t have” + past participle ลองเขียน “it can’t have stayed in the bag.”') }
  ], avoid: [
    { test: new RegExp('\\b' + MOD + '\\s+have\\s+' + WRONG_PP + '\\b|\\b(?:must|might|may|could|can[\'’]t|should|would)\\s+(?:of|had)\\b', 'i'), hint: W('After must / might / can’t use “have” + past participle: must have gone (not “must of gone” or “must have went”).', 'หลัง must / might / can’t ใช้ “have” + past participle: must have gone (ไม่ใช่ “must of gone” หรือ “must have went”)') },
    { test: /\bmust(?:n['’]t|\s+not)\s+have\b/i, hint: W('To say something was impossible, use “can’t have” + past participle (not “mustn’t have”).', 'การบอกว่าเป็นไปไม่ได้ ใช้ “can’t have” + past participle (ไม่ใช่ “mustn’t have”)') }
  ] };
  R.b2u8 = { need: [
    { test: t => count(/,\s*(?:which|who|whose|where|when)\b/, t) >= 2, ok: W('You added two details with non-defining relative clauses.', 'คุณเพิ่มรายละเอียด 2 อย่างด้วย non-defining relative clause แล้ว'), hint: W('I could not find two clauses with “, which / , who …”. Try “Oak Hall, which has a larger stage, is the new venue.”', 'ไม่พบประโยคย่อยแบบ “, which / , who …” ครบ 2 ครั้ง ลองเขียน “Oak Hall, which has a larger stage, is the new venue.”') }
  ], avoid: [
    { test: /,\s*that\b/i, hint: W('Do not use “that” for extra information. Use which (things) or who (people): “Oak Hall, which has…”.', 'ข้อมูลเสริมไม่ใช้ “that” ให้ใช้ which (สิ่งของ) หรือ who (คน): “Oak Hall, which has…”') },
    { test: (t, s) => s.some(x => /^(?:[A-Z][a-z]+\s+){1,2}(?:who|which|whose)\b/.test(x)) || /[a-z]\s+(?:[A-Z][a-z]+\s+){1,2}(?:who|which|whose)\s+[a-z]/.test(t), hint: W('Put commas around extra information about a name: “Maya, who runs the event, says…”.', 'ข้อมูลเสริมเกี่ยวกับชื่อให้ใส่ comma ครอบ: “Maya, who runs the event, says…”') }
  ] };
  R.b2u10 = { need: [
    { test: (t, s) => s.some(x => !/\?\s*$/.test(x) && /\bit\s+(?:is|was|['’]s)\s+(?:not\s+)?(?:[a-z'’-]+\s+){1,7}?(?:that|who|which)\b/i.test(x)), ok: W('You used an it-cleft (It was … that …).', 'คุณใช้ it-cleft แล้ว (It was … that …)'), hint: W('I could not find an it-cleft. Try “It was the late booking that caused problems.”', 'ไม่พบ it-cleft ลองเขียน “It was the late booking that caused problems.”') },
    { test: (t, s) => s.some(x => !/\?\s*$/.test(x) && /\bwhat\s+(?:[a-z'’-]+\s+){1,4}?(?:is|was|are|were)\b/i.test(x)), ok: W('You used a what-cleft (What we need is …).', 'คุณใช้ what-cleft แล้ว (What we need is …)'), hint: W('I could not find a what-cleft. Try “What we need is a gap between sessions.”', 'ไม่พบ what-cleft ลองเขียน “What we need is a gap between sessions.”') }
  ] };
  R.b2u11 = { need: [
    { test: /\b(?:had|have|has|having|get|gets|got|getting)\s+(?:the\s+|a\s+|an\s+|our\s+|my\s+|their\s+|its\s+|his\s+|her\s+)?(?:[a-z'’-]+\s+){1,5}?(?:\w{3,}ed|replaced|fixed|repaired|cleaned|painted|installed|checked|moved|changed|renewed|built|made|done|cut|set|put|taken|given|sent|kept|held|sold|fitted|mended|serviced|tested)\b/i, ok: W('You used have / get + object + past participle.', 'คุณใช้ have / get + object + past participle แล้ว'), hint: W('I could not find have / get something done. Try “We had a broken lamp replaced.”', 'ไม่พบ have / get something done ลองเขียน “We had a broken lamp replaced.”') },
    { test: /\b(?:will|['’]ll|going\s+to|shall)\s+(?:also\s+|then\s+)?(?:have|get)\b/i, ok: W('You used a future form for a service still to arrange.', 'คุณใช้รูปอนาคตกับบริการที่ยังต้องจัดแล้ว'), hint: W('I could not find a future form. Try “Next week we’ll get the light checked.”', 'ไม่พบรูปอนาคต ลองเขียน “Next week we’ll get the light checked.”') }
  ], avoid: [
    { test: /\bget\s+(?:the|a|an|our|my|their|his|her)\s+(?:[a-z'’-]+\s+)?(?:fix|repair|replace|check|clean|paint|install|change|move|renew|mend|service|test)\b/i, hint: W('With “get something done” use the past participle: get the light checked (not “get the light check”).', 'โครงสร้าง “get something done” ใช้ past participle: get the light checked (ไม่ใช่ “get the light check”)') }
  ] };

  /* ---------------- C1 / C2 ----------------
     Only two units have grammar a rule can see: C1 unit 8 (participle clause, fronted time phrase)
     and C2 unit 9 (inversion). All other C1 / C2 units are about meaning, tone or audience, so they use
     the universal checks only. */
  /* a sentence that starts with a negative / limiting adverbial and so needs inversion (auxiliary before the subject) */
  const NEG_FRONT = '(?:Never(?:\\s+before)?|Rarely|Seldom|Hardly|Scarcely|Barely|Little|Only\\s+(?:then|now|later))';
  const NEG_BAD = s => s.some(x => new RegExp('^' + NEG_FRONT + '\\s+(?:I|we|you|he|she|they|it)\\b', 'i').test(x) || /^Not\s+only\s+(?:I|we|you|he|she|they|it)\s+(?:have|has|had|can|could|would|will|was|were|am|is|are)\b/i.test(x));
  R.c1u8 = { need: [
    { test: (t, s) => s.some(x => new RegExp('^(?:Having\\s+(?:been\\s+)?' + PP + '|Being\\s+' + PP + '|Not\\s+(?:having|knowing|wanting)\\s+\\w+|(?:After|Before|While|When|On|Upon|Since|By)\\s+' + ING + '|(?!(?:nothing|something|anything|everything)\\b)' + ING + ')\\b[^,.!?]*,', 'i').test(x)), ok: W('You used a participle clause at the start of a sentence.', 'คุณใช้ participle clause ต้นประโยคแล้ว'), hint: W('I could not find a participle clause. Try “Having checked both pockets, I went back.”', 'ไม่พบ participle clause ลองเขียน “Having checked both pockets, I went back.”') },
    { test: (t, s) => s.some(x => /^(?:then|later|soon|suddenly|eventually|finally|at\s+(?:first|last|that\s+moment)|in\s+the\s+end|for\s+a\s+moment|by\s+(?:then|the\s+time)|that\s+(?:evening|morning|night|afternoon|day)|the\s+(?:next|following)\s+(?:day|morning|week)|one\s+(?:day|morning|evening|afternoon|night)|(?:a\s+)?(?:moment|minute|while|week|day|year|hour)s?\s+later|(?:just\s+)?(?:as\s+soon\s+as|after|before|when|once)\b|only\s+(?:then|now|later|after|when)|not\s+until|no\s+sooner|hardly|never)\b/i.test(x)), ok: W('You started a sentence with a time phrase.', 'คุณขึ้นต้นประโยคด้วยวลีบอกเวลาแล้ว'), hint: W('I could not find a time phrase at the start of a sentence (Then, Only then, Later that day…).', 'ไม่พบวลีบอกเวลาต้นประโยค (Then, Only then, Later that day…)') }
  ], avoid: [
    { test: (t, s) => s.some(x => new RegExp('^(?:Having\\s+(?:been\\s+)?' + PP + '|Being\\s+' + PP + '|(?:After|Before|While|When|On|Upon)\\s+' + ING + '|' + ING + ')\\b[^,.!?]*,\\s*(?:the|a|an|there|it|this|that|these|those)\\b', 'i').test(x) && !/^(?:After|Before|While|When)\s+(?:the|a|an|it)\b/i.test(x)), hint: W('Check the participle clause and the main clause share one subject: “Having checked my pockets, I went back” (not “…, the bus came”).', 'ตรวจว่า participle clause กับประโยคหลักใช้ประธานเดียวกัน: “Having checked my pockets, I went back” (ไม่ใช่ “…, the bus came”)') },
    { test: (t, s) => s.some(x => new RegExp('^Having\\s+(?:' + WRONG_PP + '|(?:go|see|eat|do|take|come|write|buy|get|give|leave|forget|check|ask|know|call|find|miss|catch|book|look|walk|search|read)\\b)', 'i').test(x)), hint: W('After “Having” use the past participle: Having checked, Having gone (not “Having check”, “Having went”).', 'หลัง “Having” ใช้ past participle: Having checked, Having gone (ไม่ใช่ “Having check”, “Having went”)') },
    { test: (t, s) => NEG_BAD(s), hint: W('After Only then / Never / Hardly… put the auxiliary before the subject: “Only then did I notice…”.', 'หลัง Only then / Never / Hardly… ให้วางกริยาช่วยไว้หน้าประธาน: “Only then did I notice…”') }
  ] };
  R.c2u9 = { need: [
    { test: (t, s) => s.some(x => new RegExp('^(?:Never|Rarely|Seldom|Hardly|Scarcely|Barely|Little|Not\\s+only|Not\\s+until|No\\s+sooner|Only\\s+(?:then|now|later|after|when|by)|Nowhere|At\\s+no\\s+time|Under\\s+no\\s+circumstances|In\\s+no\\s+way)\\b[^.!?]*?\\b(?:did|do|does|had|have|has|was|were|could|would|will|can|should|is|are|am)\\s+\\w+', 'i').test(x)), ok: W('You used an inversion (auxiliary before the subject).', 'คุณใช้ inversion แล้ว (กริยาช่วยอยู่หน้าประธาน)'), hint: W('I could not find an inversion. Try “Never have we seen…” or “Not only did they…”.', 'ไม่พบ inversion ลองเขียน “Never have we seen…” หรือ “Not only did they…”') },
    { test: (t, s) => s.some(x => x.split(/\s+/).length <= 5), ok: W('You wrote a short, punchy sentence.', 'คุณเขียนประโยคสั้น ๆ ที่หนักแน่นแล้ว'), hint: W('I could not find a short punchy sentence (five words or fewer).', 'ไม่พบประโยคสั้นที่หนักแน่น (ไม่เกิน 5 คำ)') },
    { test: (t, s) => s.some(x => x.split(/\s+/).length >= 22), ok: W('You wrote a long flowing sentence.', 'คุณเขียนประโยคยาวที่ไหลลื่นแล้ว'), hint: W('I could not find a long flowing sentence (about 22 words or more).', 'ไม่พบประโยคยาวที่ไหลลื่น (ประมาณ 22 คำขึ้นไป)') },
    { test: /,\s+[^,.!?;]+?,?\s+(?:and|or)\s+[a-z]/i, ok: W('You wrote a list of three.', 'คุณเขียนรายการ 3 อย่างแล้ว'), hint: W('I could not find a list of three (A, B and C) with the same shape.', 'ไม่พบรายการ 3 อย่าง (A, B and C) ที่โครงสร้างเหมือนกัน') },
    { test: /\bpaus\w*/i, ok: W('You added a note about where to pause.', 'คุณเขียนหมายเหตุว่าจะหยุดตรงไหนแล้ว'), hint: W('I could not find your note about where you would pause.', 'ไม่พบหมายเหตุว่าคุณจะหยุดตรงไหน') }
  ], avoid: [
    { test: (t, s) => NEG_BAD(s), hint: W('In an inversion the auxiliary comes before the subject: “Never have we seen…” (not “Never we have seen…”).', 'ใน inversion กริยาช่วยมาก่อนประธาน: “Never have we seen…” (ไม่ใช่ “Never we have seen…”)') }
  ] };
})();
