/* Fasih — extras: practice conversations (no AI needed), roots & verbs trainer, shadowing, backup files.
   All Arabic here is written out by hand (not generated while the app runs). Saudi conversations are labelled as dialect. */
'use strict';

/* ---------- practice conversations ----------
   ['p', arabic, english]  = the other person speaks
   ['u', [correct, wrong, wrong]]  each reply = [arabic, english, why-it's-wrong]
   ['e', arabic, english]  = closing line */
const DIALOGS = [
 { id: 'd_meet', v: 'fusha', lv: 1, en: 'Meeting someone', ar: 'تَعَارُفٌ', lines: [
  ['p', 'مَرْحَبًا! أَنَا خَالِدٌ. مَا اسْمُكَ؟', 'Hello! I’m Khalid. What’s your name?'],
  ['u', [['أَهْلًا يَا خَالِدُ، اِسْمِي سَامِي.', 'Hi Khalid, my name is Sami.'], ['أَنَا بِخَيْرٍ، شُكْرًا.', 'I’m fine, thanks.', 'He asked your name, not how you are.'], ['مَعَ السَّلَامَةِ.', 'Goodbye.', 'That ends the conversation — he asked your name.']]],
  ['p', 'تَشَرَّفْنَا يَا سَامِي. مِنْ أَيْنَ أَنْتَ؟', 'Nice to meet you, Sami. Where are you from?'],
  ['u', [['أَنَا مِنْ بِرِيطَانِيَا. وَأَنْتَ؟', 'I’m from Britain. And you?'], ['أَنَا طَالِبٌ.', 'I’m a student.', 'مِنْ أَيْنَ asks where you are from.'], ['اِسْمِي سَامِي.', 'My name is Sami.', 'You already gave your name — he asked where you are from.']]],
  ['p', 'أَنَا مِنَ السُّعُودِيَّةِ، مِنَ الرِّيَاضِ. مَاذَا تَعْمَلُ؟', 'I’m from Saudi Arabia, from Riyadh. What do you do?'],
  ['u', [['أَنَا طَالِبٌ، أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.', 'I’m a student, I study Arabic.'], ['أَنَا مِنْ لَنْدَنَ.', 'I’m from London.', 'مَاذَا تَعْمَلُ asks what you do.'], ['صَبَاحُ النُّورِ.', 'Good morning (reply).', 'That replies to “good morning”.']]],
  ['p', 'مَا شَاءَ اللَّهُ! لُغَتُكَ جَمِيلَةٌ.', 'Masha’Allah! Your Arabic is lovely.'],
  ['u', [['شُكْرًا جَزِيلًا!', 'Thank you very much!'], ['لَا، أَنَا مِنَ الرِّيَاضِ.', 'No, I’m from Riyadh.', 'He paid you a compliment — say thank you.'], ['أَيْنَ الْمَطْعَمُ؟', 'Where is the restaurant?', 'That doesn’t answer a compliment.']]],
  ['e', 'الْعَفْوُ. مَعَ السَّلَامَةِ يَا سَامِي!', 'You’re welcome. Goodbye, Sami!'] ] },
 { id: 'd_cafe', v: 'fusha', lv: 1, en: 'At a café', ar: 'فِي الْمَقْهَى', lines: [
  ['p', 'أَهْلًا وَسَهْلًا! مَاذَا تُرِيدُ؟', 'Welcome! What would you like?'],
  ['u', [['أُرِيدُ قَهْوَةً، مِنْ فَضْلِكَ.', 'I’d like a coffee, please.'], ['أَنَا مِنْ مِصْرَ.', 'I’m from Egypt.', 'He asked what you want.'], ['وَعَلَيْكُمُ السَّلَامُ.', 'And upon you be peace.', 'That replies to السَّلَامُ عَلَيْكُمْ.']]],
  ['p', 'قَهْوَةٌ عَرَبِيَّةٌ أَمْ قَهْوَةٌ بِالْحَلِيبِ؟', 'Arabic coffee or coffee with milk?'],
  ['u', [['قَهْوَةٌ عَرَبِيَّةٌ، لَوْ سَمَحْتَ.', 'Arabic coffee, please.'], ['نَعَمْ، أَنَا طَالِبٌ.', 'Yes, I’m a student.', 'He gave you a choice (أَمْ = or).'], ['فِي الْبَيْتِ.', 'At home.', 'That answers “where?”']]],
  ['p', 'تَفَضَّلْ. هَلْ تُرِيدُ شَيْئًا آخَرَ؟', 'Here you are. Would you like anything else?'],
  ['u', [['نَعَمْ، أُرِيدُ مَاءً أَيْضًا.', 'Yes, I’d like water too.'], ['اِسْمِي سَامِي.', 'My name is Sami.', 'He asked if you want anything else.'], ['أَنَا بِخَيْرٍ.', 'I’m fine.', 'That answers “how are you?”']]],
  ['p', 'حَسَنًا. الْحِسَابُ عَشَرَةُ رِيَالَاتٍ.', 'OK. The bill is ten riyals.'],
  ['u', [['تَفَضَّلْ. شُكْرًا!', 'Here you are. Thanks!'], ['أُرِيدُ قَهْوَةً.', 'I want a coffee.', 'You already ordered — now pay.'], ['مِنْ أَيْنَ أَنْتَ؟', 'Where are you from?', 'He told you the price — pay and thank him.']]],
  ['e', 'شُكْرًا لَكَ. مَعَ السَّلَامَةِ!', 'Thank you. Goodbye!'] ] },
 { id: 'd_way', v: 'fusha', lv: 1, en: 'Asking the way', ar: 'السُّؤَالُ عَنِ الطَّرِيقِ', lines: [
  ['p', 'تَفَضَّلْ، كَيْفَ أُسَاعِدُكَ؟', 'Yes, how can I help you?'],
  ['u', [['عَفْوًا، أَيْنَ الْمَسْجِدُ؟', 'Excuse me, where is the mosque?'], ['الْمَسْجِدُ كَبِيرٌ.', 'The mosque is big.', 'You need to ask where it is.'], ['أَنَا بِخَيْرٍ، شُكْرًا.', 'I’m fine, thanks.', 'He offered help — ask your question.']]],
  ['p', 'الْمَسْجِدُ قَرِيبٌ. اِذْهَبْ مُسْتَقِيمًا ثُمَّ إِلَى الْيَمِينِ.', 'The mosque is close. Go straight, then to the right.'],
  ['u', [['هَلْ هُوَ بَعِيدٌ؟', 'Is it far?'], ['أُرِيدُ قَهْوَةً.', 'I want a coffee.', 'You’re asking for directions.'], ['أَنَا مِنْ لَنْدَنَ.', 'I’m from London.', 'He didn’t ask where you’re from.']]],
  ['p', 'لَا، لَيْسَ بَعِيدًا. خَمْسُ دَقَائِقَ فَقَطْ.', 'No, it isn’t far. Only five minutes.'],
  ['u', [['شُكْرًا جَزِيلًا!', 'Thank you very much!'], ['هُوَ كَبِيرٌ جِدًّا.', 'It’s very big.', 'He helped you — thank him.'], ['مَاذَا تُرِيدُ؟', 'What do you want?', 'That’s what a waiter asks.']]],
  ['e', 'الْعَفْوُ.', 'You’re welcome.'] ] },
 { id: 'd_family', v: 'fusha', lv: 1, en: 'Talking about family', ar: 'الْعَائِلَةُ', lines: [
  ['p', 'هَلْ عِنْدَكَ إِخْوَةٌ؟', 'Do you have brothers and sisters?'],
  ['u', [['نَعَمْ، عِنْدِي أَخٌ وَأُخْتٌ.', 'Yes, I have a brother and a sister.'], ['أَنَا فِي الْبَيْتِ.', 'I’m at home.', 'هَلْ عِنْدَكَ… asks “do you have…?”'], ['هُوَ مُعَلِّمٌ.', 'He’s a teacher.', 'Who is “he”? Answer the question first.']]],
  ['p', 'مَا شَاءَ اللَّهُ. كَمْ عُمْرُ أَخِيكَ؟', 'Masha’Allah. How old is your brother?'],
  ['u', [['عُمْرُهُ عِشْرُونَ سَنَةً.', 'He’s twenty years old.'], ['اِسْمُهَا مَرْيَمُ.', 'Her name is Maryam.', 'He asked your brother’s age.'], ['هُوَ فِي الْمَدْرَسَةِ.', 'He’s at school.', 'كَمْ عُمْرُ asks how old.']]],
  ['p', 'وَمَاذَا يَعْمَلُ؟', 'And what does he do?'],
  ['u', [['هُوَ مُهَنْدِسٌ.', 'He’s an engineer.'], ['أَنَا طَالِبٌ.', 'I’m a student.', 'يَعْمَلُ = he does — he asked about your brother.'], ['عُمْرُهُ عِشْرُونَ سَنَةً.', 'He’s twenty.', 'You already said his age.']]],
  ['p', 'وَأُخْتُكَ؟', 'And your sister?'],
  ['u', [['هِيَ طَالِبَةٌ فِي الْجَامِعَةِ.', 'She’s a student at university.'], ['هُوَ طَالِبٌ فِي الْجَامِعَةِ.', 'He’s a student at university.', 'Your sister is feminine: هِيَ طَالِبَةٌ.'], ['أَنَا بِخَيْرٍ.', 'I’m fine.', 'He asked about your sister.']]],
  ['e', 'جَمِيلٌ! بَارَكَ اللَّهُ فِيهِمْ.', 'Lovely! May God bless them.'] ] },
 { id: 'd_market', v: 'fusha', lv: 2, en: 'At the market', ar: 'فِي السُّوقِ', lines: [
  ['p', 'السَّلَامُ عَلَيْكُمْ.', 'Peace be upon you.'],
  ['u', [['وَعَلَيْكُمُ السَّلَامُ. بِكَمِ التُّفَّاحُ؟', 'And upon you be peace. How much are the apples?'], ['مَعَ السَّلَامَةِ.', 'Goodbye.', 'Reply to the greeting with وَعَلَيْكُمُ السَّلَامُ.'], ['أَنَا مِنَ الرِّيَاضِ.', 'I’m from Riyadh.', 'Reply to the greeting first.']]],
  ['p', 'الْكِيلُو بِخَمْسَةِ رِيَالَاتٍ.', 'A kilo is five riyals.'],
  ['u', [['أُرِيدُ كِيلُوَيْنِ، مِنْ فَضْلِكَ.', 'I’d like two kilos, please.'], ['هُوَ بَعِيدٌ جِدًّا.', 'It’s very far.', 'You’re buying apples, not asking directions.'], ['عِنْدِي أَخٌ.', 'I have a brother.', 'Say how much you want.']]],
  ['p', 'تَفَضَّلْ. الْمَجْمُوعُ عَشَرَةُ رِيَالَاتٍ.', 'Here you are. That’s ten riyals in total.'],
  ['u', [['هَلْ عِنْدَكَ مَوْزٌ أَيْضًا؟', 'Do you have bananas too?'], ['اِسْمِي سَامِي.', 'My name is Sami.', 'He didn’t ask your name.'], ['أَنَا طَالِبٌ.', 'I’m a student.', 'He didn’t ask what you do.']]],
  ['p', 'نَعَمْ، الْمَوْزُ هُنَاكَ.', 'Yes, the bananas are over there.'],
  ['u', [['شُكْرًا، هٰذِهِ عَشَرَةُ رِيَالَاتٍ.', 'Thanks, here’s ten riyals.'], ['لَا، لَيْسَ بَعِيدًا.', 'No, it isn’t far.', 'That answers “is it far?”'], ['مَا اسْمُكَ؟', 'What’s your name?', 'Time to pay.']]],
  ['e', 'شُكْرًا لَكَ. مَعَ السَّلَامَةِ.', 'Thank you. Goodbye.'] ] },
 { id: 'd_doctor', v: 'fusha', lv: 2, en: 'At the doctor', ar: 'عِنْدَ الطَّبِيبِ', lines: [
  ['p', 'مِمَّ تَشْكُو؟', 'What’s the problem?'],
  ['u', [['عِنْدِي صُدَاعٌ.', 'I have a headache.'], ['أَنَا مِنْ بِرِيطَانِيَا.', 'I’m from Britain.', 'The doctor asked what’s wrong.'], ['أُرِيدُ كِيلُوَيْنِ.', 'I’d like two kilos.', 'You’re at the doctor, not the market.']]],
  ['p', 'مُنْذُ مَتَى؟', 'Since when?'],
  ['u', [['مُنْذُ يَوْمَيْنِ.', 'For two days.'], ['هُوَ مُهَنْدِسٌ.', 'He’s an engineer.', 'مُنْذُ مَتَى asks how long.'], ['فِي الْبَيْتِ.', 'At home.', 'That answers “where?”']]],
  ['p', 'هَلْ عِنْدَكَ حُمَّى؟', 'Do you have a fever?'],
  ['u', [['لَا، لَيْسَ عِنْدِي حُمَّى.', 'No, I don’t have a fever.'], ['لَا، لَسْتُ طَالِبًا.', 'No, I’m not a student.', 'He asked about a fever (حُمَّى).'], ['نَعَمْ، عِنْدِي أَخٌ.', 'Yes, I have a brother.', 'He asked about a fever.']]],
  ['p', 'خُذْ هٰذَا الدَّوَاءَ، وَاشْرَبْ مَاءً كَثِيرًا.', 'Take this medicine, and drink lots of water.'],
  ['u', [['شُكْرًا يَا دُكْتُورُ.', 'Thank you, doctor.'], ['بِكَمِ التُّفَّاحُ؟', 'How much are the apples?', 'Thank the doctor.'], ['أَيْنَ الْمَسْجِدُ؟', 'Where is the mosque?', 'Thank the doctor.']]],
  ['e', 'سَلَامَتُكَ!', 'Get well soon!'] ] },
 { id: 'd_hotel', v: 'fusha', lv: 2, en: 'At the hotel', ar: 'فِي الْفُنْدُقِ', lines: [
  ['p', 'مَسَاءُ الْخَيْرِ، أَهْلًا بِكَ فِي الْفُنْدُقِ.', 'Good evening, welcome to the hotel.'],
  ['u', [['مَسَاءُ النُّورِ. عِنْدِي حَجْزٌ.', 'Good evening. I have a booking.'], ['عِنْدِي صُدَاعٌ.', 'I have a headache.', 'Greet back and say why you’re here.'], ['مُنْذُ يَوْمَيْنِ.', 'For two days.', 'Nobody asked “since when?”']]],
  ['p', 'مَا اسْمُكَ، مِنْ فَضْلِكَ؟', 'Your name, please?'],
  ['u', [['اِسْمِي سَامِي.', 'My name is Sami.'], ['أَنَا بِخَيْرٍ.', 'I’m fine.', 'He asked your name.'], ['مِنَ السُّعُودِيَّةِ.', 'From Saudi Arabia.', 'He asked your name.']]],
  ['p', 'كَمْ لَيْلَةً؟', 'How many nights?'],
  ['u', [['ثَلَاثُ لَيَالٍ.', 'Three nights.'], ['عُمْرُهُ عِشْرُونَ سَنَةً.', 'He’s twenty.', 'كَمْ لَيْلَةً asks how many nights.'], ['فِي الطَّابِقِ الثَّانِي.', 'On the second floor.', 'He asked how many nights.']]],
  ['p', 'تَفَضَّلِ الْمِفْتَاحَ. غُرْفَتُكَ فِي الطَّابِقِ الثَّانِي.', 'Here’s the key. Your room is on the second floor.'],
  ['u', [['شُكْرًا. مَتَى الْفُطُورُ؟', 'Thanks. When is breakfast?'], ['مِمَّ تَشْكُو؟', 'What’s the problem?', 'That’s what a doctor asks.'], ['لَيْسَ عِنْدِي حُمَّى.', 'I don’t have a fever.', 'Nobody asked about a fever.']]],
  ['e', 'الْفُطُورُ مِنَ السَّاعَةِ السَّابِعَةِ إِلَى السَّاعَةِ الْعَاشِرَةِ.', 'Breakfast is from seven o’clock to ten o’clock.'] ] },
 { id: 'd_plans', v: 'fusha', lv: 2, en: 'Weekend plans', ar: 'نِهَايَةُ الْأُسْبُوعِ', lines: [
  ['p', 'مَاذَا تَفْعَلُ يَوْمَ الْجُمُعَةِ؟', 'What are you doing on Friday?'],
  ['u', [['أَذْهَبُ إِلَى الْمَسْجِدِ، ثُمَّ أَزُورُ أَهْلِي.', 'I go to the mosque, then I visit my family.'], ['ذَهَبْتُ إِلَى الْمَسْجِدِ أَمْسِ.', 'I went to the mosque yesterday.', 'That’s the past — he asked about Friday.'], ['عِنْدِي حَجْزٌ.', 'I have a booking.', 'That’s for a hotel.']]],
  ['p', 'جَمِيلٌ! وَيَوْمَ السَّبْتِ؟', 'Lovely! And on Saturday?'],
  ['u', [['لَيْسَ عِنْدِي شَيْءٌ.', 'I don’t have anything on.'], ['هِيَ طَالِبَةٌ.', 'She’s a student.', 'He asked about your Saturday.'], ['شُكْرًا يَا دُكْتُورُ.', 'Thank you, doctor.', 'He isn’t a doctor.']]],
  ['p', 'هَلْ تُرِيدُ أَنْ نَذْهَبَ إِلَى الْمَطْعَمِ مَعًا؟', 'Would you like us to go to the restaurant together?'],
  ['u', [['نَعَمْ، فِكْرَةٌ جَمِيلَةٌ! مَتَى؟', 'Yes, lovely idea! When?'], ['نَعَمْ، عِنْدِي أُخْتٌ.', 'Yes, I have a sister.', 'He invited you out.'], ['لَا، لَيْسَ بَعِيدًا.', 'No, it isn’t far.', 'He invited you out.']]],
  ['p', 'فِي السَّاعَةِ الثَّامِنَةِ مَسَاءً.', 'At eight in the evening.'],
  ['u', [['مُمْتَازٌ، أَرَاكَ هُنَاكَ.', 'Great, see you there.'], ['مُنْذُ يَوْمَيْنِ.', 'For two days.', 'He told you the time — agree.'], ['كَمْ لَيْلَةً؟', 'How many nights?', 'That’s a hotel question.']]],
  ['e', 'إِلَى اللِّقَاءِ!', 'See you!'] ] },
 { id: 'ds_meet', v: 'saudi', lv: 1, en: 'Meeting someone', ar: 'تعارف', lines: [
  ['p', 'هلا والله! وش اسمك؟', 'Hey there! What’s your name?'],
  ['u', [['اسمي سامي، وانت؟', 'My name’s Sami, and you?'], ['أنا زين الحمد لله.', 'I’m good, thank God.', 'He asked your name (وش = what).'], ['مع السلامة.', 'Bye.', 'He asked your name.']]],
  ['p', 'أنا فهد. كيف حالك؟', 'I’m Fahad. How are you?'],
  ['u', [['الحمد لله زين، وانت كيفك؟', 'Good, thank God — and how are you?'], ['اسمي سامي.', 'My name’s Sami.', 'He asked how you are.'], ['من الرياض.', 'From Riyadh.', 'He asked how you are.']]],
  ['p', 'بخير الله يسلمك. من وين انت؟', 'Fine, God keep you. Where are you from?'],
  ['u', [['أنا من بريطانيا.', 'I’m from Britain.'], ['أبغى قهوة.', 'I want coffee.', 'من وين = from where.'], ['زين.', 'Good.', 'He asked where you’re from.']]],
  ['p', 'يا هلا! حياك الله في السعودية.', 'Welcome! Great to have you in Saudi.'],
  ['u', [['الله يحييك، مشكور!', 'Thanks, God bless you!'], ['وش اسمك؟', 'What’s your name?', 'He already told you — he’s welcoming you.'], ['كم الحساب؟', 'How much is the bill?', 'He’s welcoming you.']]],
  ['e', 'العفو.', 'You’re welcome.'] ] },
 { id: 'ds_cafe', v: 'saudi', lv: 1, en: 'At a café', ar: 'في الكوفي', lines: [
  ['p', 'هلا، وش تبغى؟', 'Hi, what would you like?'],
  ['u', [['أبغى قهوة عربية لو سمحت.', 'I’d like Arabic coffee, please.'], ['من بريطانيا.', 'From Britain.', 'He asked what you want (تبغى = you want).'], ['الحمد لله زين.', 'Good, thank God.', 'He asked what you want.']]],
  ['p', 'تبغى معها تمر؟', 'Do you want dates with it?'],
  ['u', [['إيه، مشكور.', 'Yes, thanks.'], ['اسمي سامي.', 'My name’s Sami.', 'He asked about dates (تمر).'], ['وين المسجد؟', 'Where’s the mosque?', 'Answer his question first.']]],
  ['p', 'تفضل.', 'Here you are.'],
  ['u', [['كم الحساب؟', 'How much is it?'], ['أنا من الرياض.', 'I’m from Riyadh.', 'Ask for the bill.'], ['حياك الله.', 'Welcome.', 'That’s what the host says.']]],
  ['p', 'خمسطعش ريال.', 'Fifteen riyals.'],
  ['u', [['تفضل، يعطيك العافية.', 'Here you go, thanks for your effort.'], ['أبغى قهوة.', 'I want coffee.', 'You already ordered — pay now.'], ['وش اسمك؟', 'What’s your name?', 'Time to pay.']]],
  ['e', 'الله يعافيك.', 'God keep you well.'] ] },
 { id: 'ds_taxi', v: 'saudi', lv: 2, en: 'Taking a taxi', ar: 'في التاكسي', lines: [
  ['p', 'هلا، وين تبي تروح؟', 'Hi, where do you want to go?'],
  ['u', [['ودني المطار لو سمحت.', 'Take me to the airport, please.'], ['أبغى قهوة عربية.', 'I want Arabic coffee.', 'وين = where — say where you’re going.'], ['أنا زين.', 'I’m fine.', 'He asked where you’re going.']]],
  ['p', 'إن شاء الله. معك شنط؟', 'Sure. Do you have bags?'],
  ['u', [['إيه، شنطتين.', 'Yes, two bags.'], ['لا، ما أبغى تمر.', 'No, I don’t want dates.', 'He asked about bags (شنط).'], ['من بريطانيا.', 'From Britain.', 'He asked about bags.']]],
  ['p', 'تمام. وصلنا!', 'OK. We’re here!'],
  ['u', [['كم أعطيك؟', 'How much do I owe you?'], ['وين تبي تروح؟', 'Where do you want to go?', 'That’s the driver’s question.'], ['اسمي سامي.', 'My name’s Sami.', 'Ask how much it is.']]],
  ['p', 'خمسين ريال.', 'Fifty riyals.'],
  ['u', [['تفضل، مشكور.', 'Here you go, thanks.'], ['حياك الله في السعودية.', 'Welcome to Saudi.', 'That’s what a host says.'], ['الحمد لله زين.', 'Good, thank God.', 'Pay and say thanks.']]],
  ['e', 'العفو، الله معك.', 'You’re welcome, take care.'] ] }
];

function dlgDone(id) { return (S.prog.dlgs || {})[id] || 0; }
function openDialogs() {
  const sh = sheet({ title: 'Practice conversations', sub: 'Real situations · no AI needed' });
  const row = d => { const b = dlgDone(d.id); return `<button class="row" data-d="${d.id}"><div class="row-t"><b>${esc(d.en)} <span class="ar dl-ar">${esc(d.ar)}</span></b><small>Level ${d.lv}${b ? ' · best ' + b + '%' : ''}</small></div>${b >= 100 ? ic('check') : ic('chev')}</button>`; };
  sh.body.innerHTML = `<p class="mute">Pick the right reply, then say it out loud. Each one is a short, real exchange.</p>
   <div class="sect"><h3>Fusha</h3><div class="list">${DIALOGS.filter(d => d.v === 'fusha').map(row).join('')}</div></div>
   <div class="sect"><h3>Saudi dialect <span class="pill">Dialect</span></h3><p class="fine">Everyday Saudi speech — different from Fusha. Spelled the way people write it.</p><div class="list">${DIALOGS.filter(d => d.v === 'saudi').map(row).join('')}</div></div>`;
  sh.body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => runDialog(DIALOGS.find(d => d.id === b.dataset.d), () => { sh.close(); openDialogs(); }));
}
function runDialog(d, after) {
  const D = { hist: [] }; const steps = []; let pre = [];
  d.lines.forEach(l => {
    if (l[0] === 'p') pre.push({ ar: l[1], en: l[2] });
    else if (l[0] === 'u') {
      const opts = shuffle(l[1].map((o, i) => ({ ar: o[0], en: o[1], why: o[2] || '', ok: i === 0 })));
      steps.push({ type: 'dlg', D, pre, opts, a: opts.findIndex(o => o.ok), retry: false, prompt: 'Conversation: ' + d.en, sau: d.v === 'saudi' });
      pre = [];
    } else pre.push({ ar: l[1], en: l[2], end: 1 });
  });
  steps.push({ type: 'dlgEnd', D, pre, noScore: true });
  runSession({ title: d.en, sub: d.v === 'saudi' ? 'Saudi dialect' : 'Fusha', steps, cat: 'speak', requeue: false,
    onFinish: (st, h) => {
      const ok = st.res.filter(r => r.ok).length, pct = st.res.length ? Math.round(100 * ok / st.res.length) : 100;
      S.prog.dlgs = S.prog.dlgs || {}; S.prog.dlgs[d.id] = Math.max(dlgDone(d.id), pct);
      day().c++; addXP(5);
      sessionSummary(st, h, { title: 'Conversation done', onAgain: () => runDialog(d, after) });
    }, onClose: after });
}
function dlgHist(D, sau) {
  return `<div class="msgs dlg">${D.hist.map(m => `<div class="msg ${m.me ? 'me' : 'ai'}"><div class="bub"><p class="ar m-ar">${esc(m.ar)}</p>${m.me ? '' : `<div class="m-tools">${sayBtn(m.ar, 'sm')}<button class="lnk m-tg">Translation</button></div>`}<p class="m-en"${m.me ? '' : ' hidden'}>${esc(m.en)}</p></div></div>`).join('')}</div>`;
}
function bindHist(el) { el.querySelectorAll('.m-tg').forEach(b => b.onclick = () => { const p = b.closest('.bub').querySelector('.m-en'); p.hidden = !p.hidden; }); }
RENDER.dlg = (s, ctx) => {
  if (!s.added) { s.D.hist.push(...s.pre); s.added = 1; }
  const draw = (picked) => {
    ctx.sh.body.innerHTML = `<div class="step">${s.sau ? '<span class="pill">Saudi dialect</span>' : ''}${dlgHist(s.D)}
     ${picked ? '<div class="sect"><h3>Now say it out loud</h3><div class="dmic"></div></div>' : `<div class="q-p">Your reply:</div><div class="opts">${s.opts.map((o, i) => `<button class="opt aro" data-i="${i}"><span class="k">${i + 1}</span><span class="ot"><span class="ar">${esc(o.ar)}</span><small class="d-en" hidden>${esc(o.en)}</small></span></button>`).join('')}</div><button class="lnk show-en">Show English</button>`}</div>`;
    bindHist(ctx.sh.body);
    const last = s.D.hist[s.D.hist.length - 1];
    if (!picked) {
      $('.show-en', ctx.sh.body).onclick = e => { ctx.sh.body.querySelectorAll('.d-en').forEach(x => x.hidden = false); e.target.remove(); };
      ctx.sh.body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, o = s.opts[i], good = s.opts[s.a], ok = i === s.a;
        s.D.hist.push({ ar: good.ar, en: good.en, me: 1 });
        ctx.done({ ok, given: o.ar, correct: good.ar });
        draw(true);
        micWidget($('.dmic', ctx.sh.body), { ar: good.ar, tr: romanize(good.ar), compact: 1, onResult: speakDone });
        feedback(ctx, { ok, title: ok ? praise() : 'Not quite', detail: ok ? esc(good.en) : `${esc(o.why || 'That doesn’t fit what they said.')}<div>Better: <span class="ar fb-ar">${esc(good.ar)}</span> ${sayBtn(good.ar, 'sm')}</div><div>${esc(good.en)}</div>` });
      });
      if (last && !last.me) setTimeout(() => { if (!ctx.sh.closed) Voice.say(last.ar); }, 300);
    }
    const sc = ctx.sh.scroller; setTimeout(() => { const m = ctx.sh.body.querySelector('.msgs'); if (m && picked) sc.scrollTop = 0; }, 0);
  };
  draw(false);
};
RENDER.dlgEnd = (s, ctx) => {
  if (!s.added) { s.D.hist.push(...s.pre); s.added = 1; }
  ctx.sh.body.innerHTML = `<div class="step">${dlgHist(s.D)}</div>`; bindHist(ctx.sh.body);
  const last = s.D.hist[s.D.hist.length - 1]; if (last && !last.me) setTimeout(() => { if (!ctx.sh.closed) Voice.say(last.ar); }, 300);
  footBtn(ctx, 'Finish', () => ctx.next());
};

/* ---------- roots & verbs ---------- */
const ROOTS = [
 { r: 'ك ت ب', en: 'writing', w: [['كَتَبَ', 'he wrote'], ['كِتَابٌ', 'book'], ['كَاتِبٌ', 'writer'], ['مَكْتَبٌ', 'desk; office'], ['مَكْتَبَةٌ', 'library; bookshop'], ['مَكْتُوبٌ', 'written']] },
 { r: 'د ر س', en: 'studying', w: [['دَرَسَ', 'he studied'], ['دَرْسٌ', 'lesson'], ['مَدْرَسَةٌ', 'school'], ['مُدَرِّسٌ', 'teacher'], ['دِرَاسَةٌ', 'study; studies']] },
 { r: 'ع ل م', en: 'knowing', w: [['عَلِمَ', 'he knew'], ['عِلْمٌ', 'knowledge; science'], ['عَالِمٌ', 'scholar; scientist'], ['مُعَلِّمٌ', 'teacher'], ['تَعَلَّمَ', 'he learned']] },
 { r: 'ج ل س', en: 'sitting', w: [['جَلَسَ', 'he sat'], ['مَجْلِسٌ', 'sitting room; council'], ['جَلْسَةٌ', 'session; a sitting']] },
 { r: 'ع م ل', en: 'working', w: [['عَمِلَ', 'he worked'], ['عَمَلٌ', 'work; job'], ['عَامِلٌ', 'worker'], ['مَعْمَلٌ', 'laboratory; workshop']] },
 { r: 'س ف ر', en: 'travelling', w: [['سَافَرَ', 'he travelled'], ['سَفَرٌ', 'travel'], ['مُسَافِرٌ', 'traveller'], ['سَفَارَةٌ', 'embassy']] },
 { r: 'ش ر ب', en: 'drinking', w: [['شَرِبَ', 'he drank'], ['شَرَابٌ', 'a drink'], ['مَشْرُوبٌ', 'beverage']] },
 { r: 'ف ت ح', en: 'opening', w: [['فَتَحَ', 'he opened'], ['مِفْتَاحٌ', 'key'], ['مَفْتُوحٌ', 'open']] },
 { r: 'خ ر ج', en: 'going out', w: [['خَرَجَ', 'he went out'], ['مَخْرَجٌ', 'exit'], ['خَارِجٌ', 'outside']] },
 { r: 'د خ ل', en: 'entering', w: [['دَخَلَ', 'he entered'], ['مَدْخَلٌ', 'entrance'], ['دَاخِلٌ', 'inside']] },
 { r: 'ط ب خ', en: 'cooking', w: [['طَبَخَ', 'he cooked'], ['مَطْبَخٌ', 'kitchen'], ['طَبَّاخٌ', 'cook; chef'], ['طَبْخٌ', 'cooking']] },
 { r: 'س ك ن', en: 'living (somewhere)', w: [['سَكَنَ', 'he lived'], ['مَسْكَنٌ', 'home; dwelling'], ['سُكَّانٌ', 'inhabitants']] },
 { r: 'ح م د', en: 'praising', w: [['حَمِدَ', 'he praised'], ['الْحَمْدُ', 'praise'], ['مُحَمَّدٌ', 'Muhammad (praised one)'], ['أَحْمَدُ', 'Ahmad (most praised)'], ['مَحْمُودٌ', 'Mahmud (praised)']] },
 { r: 'س ل م', en: 'peace; safety', w: [['سَلَامٌ', 'peace'], ['إِسْلَامٌ', 'Islam (submission)'], ['مُسْلِمٌ', 'Muslim'], ['سَلِيمٌ', 'safe; sound']] },
 { r: 'ق ر أ', en: 'reading', w: [['قَرَأَ', 'he read'], ['قِرَاءَةٌ', 'reading'], ['قُرْآنٌ', 'the Qur’an (the recitation)'], ['قَارِئٌ', 'reader; reciter']] }
];
const PATTERNS = [['مَفْعَل', 'a place where it happens', 'مَكْتَبٌ · مَطْبَخٌ · مَدْخَلٌ'], ['فَاعِل', 'the person who does it', 'كَاتِبٌ · عَامِلٌ · قَارِئٌ'], ['مَفْعُول', 'the thing it’s done to', 'مَكْتُوبٌ · مَفْتُوحٌ · مَشْرُوبٌ'], ['مِفْعَال', 'a tool for doing it', 'مِفْتَاحٌ']];
/* sound three-letter verbs: letters, past middle vowel, present middle vowel, meaning */
const VERBS = [['كتب', 'a', 'u', 'write'], ['درس', 'a', 'u', 'study'], ['خرج', 'a', 'u', 'go out'], ['دخل', 'a', 'u', 'enter'], ['سكن', 'a', 'u', 'live'], ['طبخ', 'a', 'u', 'cook'],
 ['فتح', 'a', 'a', 'open'], ['ذهب', 'a', 'a', 'go'], ['جلس', 'a', 'i', 'sit'], ['رجع', 'a', 'i', 'return'], ['شرب', 'i', 'a', 'drink'], ['عمل', 'i', 'a', 'work'], ['فهم', 'i', 'a', 'understand'], ['سمع', 'i', 'a', 'hear'], ['لعب', 'i', 'a', 'play']];
const PRON = [['أَنَا', 'I'], ['أَنْتَ', 'you (m)'], ['أَنْتِ', 'you (f)'], ['هُوَ', 'he'], ['هِيَ', 'she'], ['نَحْنُ', 'we'], ['أَنْتُمْ', 'you (pl)'], ['هُمْ', 'they']];
const HV = { a: 'َ', u: 'ُ', i: 'ِ' }, SK = 'ْ';
function conj(v) {
  const [c1, c2, c3] = [...v[0]], pv = HV[v[1]], nv = HV[v[2]], F = HV.a, D = HV.u, K = HV.i;
  const ps = c1 + F + c2 + pv + c3;
  const past = [ps + SK + 'ت' + D, ps + SK + 'ت' + F, ps + SK + 'ت' + K, ps + F, ps + F + 'ت' + SK, ps + SK + 'نَا', ps + SK + 'ت' + D + 'م' + SK, ps + D + 'وا'];
  const st = c1 + SK + c2 + nv + c3;
  const pres = ['أَ' + st + D, 'تَ' + st + D, 'تَ' + st + K + 'ينَ', 'يَ' + st + D, 'تَ' + st + D, 'نَ' + st + D, 'تَ' + st + D + 'ونَ', 'يَ' + st + D + 'ونَ'];
  return { past, pres };
}
function openRoots() {
  const sh = sheet({ title: 'Roots & verbs', sub: 'How Arabic builds its words' });
  sh.body.innerHTML = `<p class="mute">Most Arabic words grow from a root of three letters. Learn the root and you can guess whole families of words.</p>
   <div class="frow"><button class="btn pri qr">${ic('target')} Roots quiz</button><button class="btn ghost qv">${ic('target')} Verbs quiz</button></div>
   <div class="sect"><h3>Patterns</h3><div class="list">${PATTERNS.map(p => `<div class="row"><div class="row-t"><b><span class="ar">${p[0]}</span> — ${esc(p[1])}</b><small class="ar">${p[2]}</small></div></div>`).join('')}</div></div>
   <div class="sect"><h3>Word families</h3><div class="list">${ROOTS.map((r, i) => `<button class="row" data-r="${i}"><div class="row-t"><b><span class="ar">${r.r}</span> · ${esc(r.en)}</b><small>${r.w.length} words</small></div>${ic('chev')}</button>`).join('')}</div></div>
   <div class="sect"><h3>Verbs — past and present</h3><div class="list">${VERBS.map((v, i) => `<button class="row" data-v="${i}"><div class="row-t"><b><span class="ar">${conj(v).past[3]}</span> · to ${esc(v[3])}</b><small class="ar">${conj(v).pres[3]}</small></div>${ic('chev')}</button>`).join('')}</div></div>`;
  sh.body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const r = ROOTS[+b.dataset.r]; const s2 = sheet({ title: r.r, sub: 'Root · ' + r.en });
    s2.body.innerHTML = `<div class="list">${r.w.map(w => `<div class="row"><div class="row-t"><b class="ar">${w[0]}</b><small>${esc(w[1])}</small></div>${sayBtn(w[0], 'sm')}</div>`).join('')}</div>`; });
  sh.body.querySelectorAll('[data-v]').forEach(b => b.onclick = () => openVerb(+b.dataset.v));
  $('.qr', sh.body).onclick = rootsQuiz; $('.qv', sh.body).onclick = () => verbsQuiz();
}
function openVerb(i) {
  const v = VERBS[i], c = conj(v); const sh = sheet({ title: 'To ' + v[3], sub: 'Past and present' });
  sh.body.innerHTML = `<table class="conj"><tr><th></th><th>Past</th><th>Present</th></tr>${PRON.map((p, k) => `<tr><td><span class="ar">${p[0]}</span><small>${p[1]}</small></td><td><button class="lnk ar" data-say="${c.past[k]}">${c.past[k]}</button></td><td><button class="lnk ar" data-say="${c.pres[k]}">${c.pres[k]}</button></td></tr>`).join('')}</table>
   <p class="fine">Tap a word to hear it.</p><button class="btn pri wide go">${ic('target')} Practise this verb</button>`;
  $('.go', sh.body).onclick = () => verbsQuiz(i);
}
function rootsQuiz() {
  const all = ROOTS.flatMap(r => r.w.map(w => ({ r: r.r, en: r.en, ar: w[0], m: w[1] })));
  const steps = shuffle(all).slice(0, 10).map((w, k) => {
    if (k % 2) { const others = shuffle(ROOTS.filter(r => r.r !== w.r)).slice(0, 3).map(r => r.r); const o = mkOpts(w.r, others);
      return { type: 'mcq', prompt: 'Which root does this word come from?', big: w.ar, bigSay: 1, opts: o.opts, a: o.a, optAr: 1, why: `${w.ar} = ${w.m}`, skill: 'roots' }; }
    const others = shuffle(all.filter(x => x.r !== w.r)).slice(0, 3).map(x => x.ar); const o = mkOpts(w.ar, others);
    return { type: 'mcq', prompt: `Which word comes from the root ${w.r} (${w.en})?`, opts: o.opts, a: o.a, optAr: 1, why: `${w.ar} = ${w.m}`, skill: 'roots' };
  });
  runSession({ title: 'Roots quiz', steps, cat: 'study', onFinish: (st, h) => { addXP(5); sessionSummary(st, h, { title: 'Roots quiz done', onAgain: rootsQuiz }); } });
}
function verbsQuiz(only) {
  const pick = () => only !== undefined ? VERBS[only] : VERBS[Math.floor(Math.random() * VERBS.length)];
  const steps = [...Array(10)].map((_, k) => {
    const v = pick(), c = conj(v), past = Math.random() < 0.5, forms = past ? c.past : c.pres, p = Math.floor(Math.random() * 8);
    if (k % 3 === 2) { const o = mkOpts(PRON[p][0] + ' · ' + PRON[p][1], shuffle(PRON.filter((x, j) => forms[j] !== forms[p])).slice(0, 3).map(x => x[0] + ' · ' + x[1]));
      return { type: 'mcq', prompt: `Who is doing it? (${past ? 'past' : 'present'} of “${v[3]}”)`, big: forms[p], bigSay: 1, opts: o.opts, a: o.a, why: `${forms[p]} = ${PRON[p][1]} ${past ? '(past)' : '(present)'}`, skill: 'verbs' }; }
    const wrong = shuffle([...new Set(forms.filter(f => f !== forms[p]))]).slice(0, 3); const o = mkOpts(forms[p], wrong);
    return { type: 'mcq', prompt: `${PRON[p][1]} — “${v[3]}”, ${past ? 'past' : 'present'}`, big: PRON[p][0], opts: o.opts, a: o.a, optAr: 1, skill: 'verbs' };
  });
  runSession({ title: 'Verbs quiz', steps, cat: 'study', onFinish: (st, h) => { addXP(5); sessionSummary(st, h, { title: 'Verbs quiz done', onAgain: () => verbsQuiz(only) }); } });
}

/* ---------- shadowing ---------- */
function openShadow() {
  const { sents } = listenPool();
  const dl = DIALOGS.filter(d => d.v === 'fusha').flatMap(d => d.lines.filter(l => l[0] !== 'u').map(l => ({ ar: l[1], en: l[2] })));
  const pool = shuffle(sents.concat(dl)).slice(0, 8);
  if (!pool.length) return toast('Finish a lesson first');
  const steps = [{ type: 'info', html: `<h2>Shadowing</h2><p class="mute">Listen to each sentence, then say it straight away — copy the rhythm, the stress and the melody, not just the words.</p><p class="mute">Play it as many times as you like. Use <b>Slower</b> first, then try at normal speed.</p>`, btn: 'Start' }]
    .concat(pool.map(s => ({ type: 'speak', ar: s.ar, en: s.en, prompt: 'Listen, then say it straight after — copy the melody', noScore: true })));
  runSession({ title: 'Shadowing', steps, cat: 'speak', onFinish: (st, h) => { addXP(5); sessionSummary(st, h, { title: 'Shadowing done' }); } });
}

/* ---------- backups as files ---------- */
function backupJSON() { return JSON.stringify({ app: 'Fasih', v: 1, at: new Date().toISOString(), profile: S.profile, prog: S.prog, srs: S.srs, custom: S.custom, convos: S.convos }); }
function lastBackup() { try { return +localStorage.getItem('fasih-lastbackup') || 0; } catch (e) { return 0; } }
async function saveBackupFile() {
  const name = 'Fasih backup ' + new Date().toISOString().slice(0, 10) + '.json';
  const blob = new Blob([backupJSON()], { type: 'application/json' });
  const mark = () => { try { localStorage.setItem('fasih-lastbackup', String(Date.now())); } catch (e) {} UI.refresh(); };
  try {
    const f = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Fasih backup' }); mark(); toast('Backup saved', 'check'); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); mark(); toast('Backup saved', 'check');
}
function backupDue() { return WEB && S.prog.xp >= 20 && Date.now() - lastBackup() > 7 * 864e5; }

const EXTRA_OPEN = { dlg: openDialogs, roots: openRoots, shadow: openShadow, backup: saveBackupFile };
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
