/* Fasih — curriculum data.
   Levels 1–2 (Fusha), the Saudi starter unit and the Qur'anic units are hand-written and checked.
   Later lessons are built by the AI from the verified outlines and grammar notes below, and are labelled as AI-generated. */
'use strict';

const LEVELS = {1:"Absolute Beginner",2:"Beginner",3:"Lower Intermediate",4:"Intermediate",5:"Upper Intermediate",6:"Advanced"};

/* ---------- Vocabulary: id|arabic|translit|english|pos|plural|root|example|example english|topic ---------- */
const V = {};
function addWords(course, rows){
  rows.trim().split("\n").forEach(line=>{
    const f=line.split("|").map(s=>s.trim());
    if(f.length<10) { console.warn("bad row", line); return; }
    V[f[0]]={id:f[0],ar:f[1],tr:f[2],en:f[3],pos:f[4],pl:f[5],root:f[6],ex:f[7],exEn:f[8],topic:f[9],course};
  });
}

addWords("fusha", `
marhaban|مَرْحَبًا|marḥaban|hello|phrase||ر ح ب|مَرْحَبًا، كَيْفَ حَالُكَ؟|Hello, how are you?|greetings
ahlan|أَهْلًا|ahlan|hi; welcome|phrase||أ ه ل|أَهْلًا يَا سَارَةُ!|Hi, Sara!|greetings
salam|السَّلَامُ عَلَيْكُمْ|as-salāmu ʿalaykum|peace be upon you (hello)|phrase||س ل م|السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ.|Peace be upon you, Ahmad.|greetings
wasalam|وَعَلَيْكُمُ السَّلَامُ|wa-ʿalaykumu s-salām|and upon you be peace (reply)|phrase||س ل م|وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ.|And upon you be peace and God's mercy.|greetings
masalama|مَعَ السَّلَامَةِ|maʿa s-salāmah|goodbye|phrase||س ل م|شُكْرًا، مَعَ السَّلَامَةِ!|Thanks, goodbye!|greetings
sabah|صَبَاحُ الْخَيْرِ|ṣabāḥu l-khayr|good morning|phrase||ص ب ح|صَبَاحُ الْخَيْرِ يَا أُمِّي.|Good morning, Mum.|greetings
sabahnur|صَبَاحُ النُّورِ|ṣabāḥu n-nūr|good morning (reply)|phrase||ن و ر|صَبَاحُ النُّورِ يَا أَحْمَدُ.|Good morning to you, Ahmad.|greetings
masa|مَسَاءُ الْخَيْرِ|masāʾu l-khayr|good evening|phrase||م س و|مَسَاءُ الْخَيْرِ يَا أُسْتَاذُ.|Good evening, teacher.|greetings
kayfa|كَيْفَ حَالُكَ؟|kayfa ḥāluka?|how are you? (to a man)|phrase||ح و ل|مَرْحَبًا يَا عَلِيُّ، كَيْفَ حَالُكَ؟|Hello Ali, how are you?|greetings
kayfaki|كَيْفَ حَالُكِ؟|kayfa ḥāluki?|how are you? (to a woman)|phrase||ح و ل|أَهْلًا يَا مَرْيَمُ، كَيْفَ حَالُكِ؟|Hi Maryam, how are you?|greetings
bikhayr|بِخَيْرٍ|bi-khayr|fine, well|phrase||خ ي ر|أَنَا بِخَيْرٍ، شُكْرًا.|I'm fine, thanks.|greetings
hamd|الْحَمْدُ لِلَّهِ|al-ḥamdu lillāh|praise be to God|phrase||ح م د|بِخَيْرٍ، الْحَمْدُ لِلَّهِ.|Fine, praise be to God.|greetings
shukran|شُكْرًا|shukran|thank you|phrase||ش ك ر|شُكْرًا جَزِيلًا!|Thank you very much!|greetings
afwan|عَفْوًا|ʿafwan|you're welcome|phrase||ع ف و|شُكْرًا! — عَفْوًا.|Thanks! — You're welcome.|greetings
waanta|وَأَنْتَ؟|wa-anta?|and you? (to a man)|phrase|||أَنَا بِخَيْرٍ، وَأَنْتَ؟|I'm fine, and you?|greetings
waanti|وَأَنْتِ؟|wa-anti?|and you? (to a woman)|phrase|||أَنَا بِخَيْرٍ، وَأَنْتِ؟|I'm fine, and you?|greetings
ana|أَنَا|anā|I|pronoun|||أَنَا طَالِبٌ.|I am a student.|pronouns
ismi|اِسْمِي|ismī|my name|noun|أَسْمَاءٌ|س م و|اِسْمِي خَالِدٌ.|My name is Khalid.|intro
maismuk|مَا اسْمُكَ؟|mā-smuka?|what's your name? (to a man)|phrase||س م و|مَا اسْمُكَ؟ — اِسْمِي يُوسُفُ.|What's your name? — My name is Yusuf.|intro
tasharrafna|تَشَرَّفْنَا|tasharrafnā|nice to meet you|phrase||ش ر ف|تَشَرَّفْنَا يَا خَالِدُ.|Nice to meet you, Khalid.|intro
ahlanwasahlan|أَهْلًا وَسَهْلًا|ahlan wa-sahlan|welcome|phrase||أ ه ل|أَهْلًا وَسَهْلًا فِي بَيْتِنَا!|Welcome to our home!|intro
naam|نَعَمْ|naʿam|yes|particle|||نَعَمْ، أَنَا طَالِبٌ.|Yes, I'm a student.|intro
la|لَا|lā|no; not|particle|||لَا، شُكْرًا.|No, thank you.|intro
talib|طَالِبٌ|ṭālib|student (m)|noun|طُلَّابٌ|ط ل ب|أَنَا طَالِبٌ فِي الْجَامِعَةِ.|I'm a student at the university.|intro
taliba|طَالِبَةٌ|ṭālibah|student (f)|noun|طَالِبَاتٌ|ط ل ب|هِيَ طَالِبَةٌ.|She is a student.|intro
aydan|أَيْضًا|ayḍan|also, too|adverb||أ ي ض|أَنَا طَالِبٌ أَيْضًا.|I'm a student too.|intro
minayna|مِنْ أَيْنَ أَنْتَ؟|min ayna anta?|where are you from? (to a man)|phrase|||مِنْ أَيْنَ أَنْتَ يَا خَالِدُ؟|Where are you from, Khalid?|countries
anamin|أَنَا مِنْ…|anā min…|I'm from…|phrase|||أَنَا مِنَ السُّعُودِيَّةِ.|I'm from Saudi Arabia.|countries
saudia|السُّعُودِيَّةُ|as-suʿūdiyyah|Saudi Arabia|noun||س ع د|أَنَا مِنَ السُّعُودِيَّةِ.|I'm from Saudi Arabia.|countries
misr|مِصْرُ|miṣr|Egypt|noun|||هُوَ مِنْ مِصْرَ.|He is from Egypt.|countries
britanya|بِرِيطَانِيَا|brīṭāniyā|Britain|noun|||هِيَ مِنْ بِرِيطَانِيَا.|She is from Britain.|countries
amrika|أَمْرِيكَا|amrīkā|America|noun|||هَلْ أَنْتَ مِنْ أَمْرِيكَا؟|Are you from America?|countries
arabi|عَرَبِيٌّ|ʿarabiyy|Arab; Arabic (m)|adjective|عَرَبٌ|ع ر ب|أَنَا عَرَبِيٌّ.|I am Arab.|countries
saudi|سُعُودِيٌّ|suʿūdiyy|Saudi (m)|adjective|سُعُودِيُّونَ|س ع د|أَنَا سُعُودِيٌّ.|I am Saudi.|countries
lugha|اللُّغَةُ الْعَرَبِيَّةُ|al-lughah al-ʿarabiyyah|the Arabic language|noun||ل غ و|أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.|I study the Arabic language.|countries
anta|أَنْتَ|anta|you (m)|pronoun|||أَنْتَ طَالِبٌ.|You are a student (m).|pronouns
anti|أَنْتِ|anti|you (f)|pronoun|||أَنْتِ طَالِبَةٌ.|You are a student (f).|pronouns
huwa|هُوَ|huwa|he; it (m)|pronoun|||هُوَ أُسْتَاذٌ.|He is a teacher.|pronouns
hiya|هِيَ|hiya|she; it (f)|pronoun|||هِيَ مُهَنْدِسَةٌ.|She is an engineer.|pronouns
nahnu|نَحْنُ|naḥnu|we|pronoun|||نَحْنُ مِنَ الرِّيَاضِ.|We are from Riyadh.|pronouns
antum|أَنْتُمْ|antum|you (plural)|pronoun|||أَنْتُمْ طُلَّابٌ.|You are students.|pronouns
hum|هُمْ|hum|they (m)|pronoun|||هُمْ فِي الْمَسْجِدِ.|They are in the mosque.|pronouns
ustadh|أُسْتَاذٌ|ustādh|teacher; professor (m)|noun|أَسَاتِذَةٌ||الْأُسْتَاذُ فِي الْفَصْلِ.|The teacher is in the classroom.|people
muhandis|مُهَنْدِسٌ|muhandis|engineer (m)|noun|مُهَنْدِسُونَ||أَبِي مُهَنْدِسٌ.|My father is an engineer.|people
muhandisa|مُهَنْدِسَةٌ|muhandisah|engineer (f)|noun|مُهَنْدِسَاتٌ||هِيَ مُهَنْدِسَةٌ مَاهِرَةٌ.|She is a skilled engineer.|people
ab|أَبٌ|ab|father|noun|آبَاءٌ|أ ب و|أَبِي فِي الْبَيْتِ.|My father is at home.|family
umm|أُمٌّ|umm|mother|noun|أُمَّهَاتٌ|أ م م|أُمِّي طَبِيبَةٌ.|My mother is a doctor.|family
akh|أَخٌ|akh|brother|noun|إِخْوَةٌ|أ خ و|هَذَا أَخِي.|This is my brother.|family
ukht|أُخْتٌ|ukht|sister|noun|أَخَوَاتٌ|أ خ و|أُخْتِي طَالِبَةٌ.|My sister is a student.|family
ibn|اِبْنٌ|ibn|son|noun|أَبْنَاءٌ|ب ن و|هَذَا ابْنِي.|This is my son.|family
bint|بِنْتٌ|bint|daughter; girl|noun|بَنَاتٌ|ب ن و|بِنْتِي صَغِيرَةٌ.|My daughter is little.|family
aila|عَائِلَةٌ|ʿāʾilah|family|noun|عَائِلَاتٌ|ع و ل|عَائِلَتِي كَبِيرَةٌ.|My family is big.|family
jadd|جَدٌّ|jadd|grandfather|noun|أَجْدَادٌ|ج د د|جَدِّي فِي مَكَّةَ.|My grandfather is in Makkah.|family
indi|عِنْدِي|ʿindī|I have|phrase||ع ن د|عِنْدِي أَخٌ وَأُخْتٌ.|I have a brother and a sister.|family
tabiba|طَبِيبَةٌ|ṭabībah|doctor (f)|noun|طَبِيبَاتٌ|ط ب ب|أُمِّي طَبِيبَةٌ.|My mother is a doctor.|people
hadha|هَذَا|hādhā|this (m)|pronoun|||هَذَا كِتَابٌ.|This is a book.|demonstratives
hadhihi|هَذِهِ|hādhihi|this (f)|pronoun|||هَذِهِ سَيَّارَةٌ.|This is a car.|demonstratives
kitab|كِتَابٌ|kitāb|book|noun|كُتُبٌ|ك ت ب|هَذَا كِتَابٌ جَدِيدٌ.|This is a new book.|objects
qalam|قَلَمٌ|qalam|pen|noun|أَقْلَامٌ|ق ل م|هَذَا قَلَمِي.|This is my pen.|objects
bayt|بَيْتٌ|bayt|house; home|noun|بُيُوتٌ|ب ي ت|هَذَا بَيْتٌ كَبِيرٌ.|This is a big house.|places
sayyara|سَيَّارَةٌ|sayyārah|car|noun|سَيَّارَاتٌ|س ي ر|هَذِهِ سَيَّارَةٌ جَدِيدَةٌ.|This is a new car.|objects
bab|بَابٌ|bāb|door|noun|أَبْوَابٌ|ب و ب|هَذَا بَابُ الْبَيْتِ.|This is the door of the house.|objects
madrasa|مَدْرَسَةٌ|madrasah|school|noun|مَدَارِسُ|د ر س|هَذِهِ مَدْرَسَةٌ.|This is a school.|places
wahid|وَاحِدٌ|wāḥid|one (1 · ١)|number||و ح د|عِنْدِي أَخٌ وَاحِدٌ.|I have one brother.|numbers
ithnan|اِثْنَانِ|ithnān|two (2 · ٢)|number||ث ن ي|وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ.|One, two, three.|numbers
thalatha|ثَلَاثَةٌ|thalāthah|three (3 · ٣)|number||ث ل ث|عِنْدِي ثَلَاثَةُ إِخْوَةٍ.|I have three brothers.|numbers
arbaa|أَرْبَعَةٌ|arbaʿah|four (4 · ٤)|number||ر ب ع|أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ.|Four, five, six.|numbers
khamsa|خَمْسَةٌ|khamsah|five (5 · ٥)|number||خ م س|عِنْدِي خَمْسَةُ كُتُبٍ.|I have five books.|numbers
sitta|سِتَّةٌ|sittah|six (6 · ٦)|number||س د س|أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ.|Four, five, six.|numbers
sabaa|سَبْعَةٌ|sabʿah|seven (7 · ٧)|number||س ب ع|فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.|There are seven days in a week.|numbers
thamaniya|ثَمَانِيَةٌ|thamāniyah|eight (8 · ٨)|number||ث م ن|سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ.|Seven, eight, nine.|numbers
tisaa|تِسْعَةٌ|tisʿah|nine (9 · ٩)|number||ت س ع|سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ.|Seven, eight, nine.|numbers
ashara|عَشَرَةٌ|ʿasharah|ten (10 · ١٠)|number||ع ش ر|هَذَا بِعَشَرَةِ رِيَالَاتٍ.|This is ten riyals.|numbers
kam|كَمْ؟|kam?|how many? how much?|question|||كَمْ أَخًا عِنْدَكَ؟|How many brothers do you have?|questions
maa|مَاءٌ|māʾ|water|noun|مِيَاهٌ|م و ه|أُرِيدُ مَاءً، مِنْ فَضْلِكَ.|I'd like water, please.|food
khubz|خُبْزٌ|khubz|bread|noun||خ ب ز|الْخُبْزُ طَازَجٌ.|The bread is fresh.|food
qahwa|قَهْوَةٌ|qahwah|coffee|noun||ق ه و|أُحِبُّ الْقَهْوَةَ الْعَرَبِيَّةَ.|I love Arabic coffee.|food
shay|شَايٌ|shāy|tea|noun|||أَشْرَبُ الشَّايَ كُلَّ صَبَاحٍ.|I drink tea every morning.|food
tamr|تَمْرٌ|tamr|dates (fruit)|noun|تُمُورٌ|ت م ر|التَّمْرُ لَذِيذٌ.|The dates are delicious.|food
urid|أُرِيدُ|urīdu|I want|verb||ر و د|أُرِيدُ قَهْوَةً.|I want a coffee.|food
minfadlik|مِنْ فَضْلِكَ|min faḍlika|please (to a man)|phrase||ف ض ل|مَاءً، مِنْ فَضْلِكَ.|Water, please.|food
dajaj|دَجَاجٌ|dajāj|chicken|noun||د ج ج|أُرِيدُ دَجَاجًا وَأَرُزًّا.|I want chicken and rice.|food
aruzz|أَرُزٌّ|aruzz|rice|noun||أ ر ز|دَجَاجٌ مَعَ أَرُزٍّ|chicken with rice|food
taam|طَعَامٌ|ṭaʿām|food|noun|أَطْعِمَةٌ|ط ع م|الطَّعَامُ جَاهِزٌ.|The food is ready.|food
lahm|لَحْمٌ|laḥm|meat|noun|لُحُومٌ|ل ح م|لَا آكُلُ اللَّحْمَ كَثِيرًا.|I don't eat much meat.|food
masjid|مَسْجِدٌ|masjid|mosque|noun|مَسَاجِدُ|س ج د|الْمَسْجِدُ قَرِيبٌ.|The mosque is near.|places
suq|سُوقٌ|sūq|market|noun|أَسْوَاقٌ|س و ق|السُّوقُ مُزْدَحِمٌ.|The market is crowded.|places
matam|مَطْعَمٌ|maṭʿam|restaurant|noun|مَطَاعِمُ|ط ع م|الْمَطْعَمُ هُنَاكَ.|The restaurant is over there.|places
jamia|جَامِعَةٌ|jāmiʿah|university|noun|جَامِعَاتٌ|ج م ع|أَدْرُسُ فِي الْجَامِعَةِ.|I study at the university.|places
madina|مَدِينَةٌ|madīnah|city|noun|مُدُنٌ|م د ن|الرِّيَاضُ مَدِينَةٌ كَبِيرَةٌ.|Riyadh is a big city.|places
ayna|أَيْنَ؟|ayna?|where?|question|||أَيْنَ الْمَسْجِدُ؟|Where is the mosque?|questions
huna|هُنَا|hunā|here|adverb|||الْمَطْعَمُ هُنَا.|The restaurant is here.|places
hunaka|هُنَاكَ|hunāka|there|adverb|||السُّوقُ هُنَاكَ.|The market is over there.|places
mustashfa|مُسْتَشْفًى|mustashfā|hospital|noun|مُسْتَشْفَيَاتٌ|ش ف ي|الْمُسْتَشْفَى بَعِيدٌ.|The hospital is far.|places
kabir|كَبِيرٌ|kabīr|big; old (people)|adjective|كِبَارٌ|ك ب ر|بَيْتٌ كَبِيرٌ|a big house|adjectives
saghir|صَغِيرٌ|ṣaghīr|small; young|adjective|صِغَارٌ|ص غ ر|سَيَّارَةٌ صَغِيرَةٌ|a small car|adjectives
jamil|جَمِيلٌ|jamīl|beautiful|adjective||ج م ل|مَدِينَةٌ جَمِيلَةٌ|a beautiful city|adjectives
jadid|جَدِيدٌ|jadīd|new|adjective|جُدُدٌ|ج د د|كِتَابٌ جَدِيدٌ|a new book|adjectives
qadim|قَدِيمٌ|qadīm|old (things)|adjective||ق د م|بَيْتٌ قَدِيمٌ|an old house|adjectives
qarib|قَرِيبٌ|qarīb|near|adjective||ق ر ب|الْمَسْجِدُ قَرِيبٌ.|The mosque is near.|adjectives
baid|بَعِيدٌ|baʿīd|far|adjective||ب ع د|الْمَطَارُ بَعِيدٌ.|The airport is far.|adjectives
ladhidh|لَذِيذٌ|ladhīdh|delicious|adjective||ل ذ ذ|الطَّعَامُ لَذِيذٌ.|The food is delicious.|adjectives
ma|مَا؟|mā?|what? (before nouns)|question|||مَا هَذَا؟|What is this?|questions
madha|مَاذَا؟|mādhā?|what? (before verbs)|question|||مَاذَا تُرِيدُ؟|What do you want?|questions
man|مَنْ؟|man?|who?|question|||مَنْ هَذَا؟|Who is this?|questions
mata|مَتَى؟|matā?|when?|question|||مَتَى الدَّرْسُ؟|When is the lesson?|questions
limadha|لِمَاذَا؟|limādhā?|why?|question|||لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟|Why do you study Arabic?|questions
hal|هَلْ|hal|(starts a yes/no question)|particle|||هَلْ أَنْتَ طَالِبٌ؟|Are you a student?|questions
kayfaq|كَيْفَ؟|kayfa?|how?|question|||كَيْفَ الْجَوُّ الْيَوْمَ؟|How is the weather today?|questions
shams|شَمْسٌ|shams|sun|noun|شُمُوسٌ|ش م س|الشَّمْسُ حَارَّةٌ.|The sun is hot.|definite
qamar|قَمَرٌ|qamar|moon|noun|أَقْمَارٌ|ق م ر|الْقَمَرُ جَمِيلٌ.|The moon is beautiful.|definite
rajul|رَجُلٌ|rajul|man|noun|رِجَالٌ|ر ج ل|الرَّجُلُ فِي الْمَسْجِدِ.|The man is in the mosque.|people
imraa|اِمْرَأَةٌ|imraʾah|woman|noun|نِسَاءٌ|م ر أ|الْمَرْأَةُ فِي السُّوقِ.|The woman is in the market.|people
walad|وَلَدٌ|walad|boy; child|noun|أَوْلَادٌ|و ل د|الْوَلَدُ صَغِيرٌ.|The boy is small.|people
nur|نُورٌ|nūr|light|noun|أَنْوَارٌ|ن و ر|النُّورُ جَمِيلٌ.|The light is beautiful.|definite
dars|دَرْسٌ|dars|lesson|noun|دُرُوسٌ|د ر س|الدَّرْسُ سَهْلٌ.|The lesson is easy.|definite
ghurfa|غُرْفَةٌ|ghurfah|room|noun|غُرَفٌ|غ ر ف|غُرْفَتِي صَغِيرَةٌ.|My room is small.|possessives
hatif|هَاتِفٌ|hātif|phone|noun|هَوَاتِفُ|ه ت ف|أَيْنَ هَاتِفُكَ؟|Where is your phone?|possessives
sadiq|صَدِيقٌ|ṣadīq|friend (m)|noun|أَصْدِقَاءُ|ص د ق|صَدِيقِي مِنْ جُدَّةَ.|My friend is from Jeddah.|people
sadiqa|صَدِيقَةٌ|ṣadīqah|friend (f)|noun|صَدِيقَاتٌ|ص د ق|صَدِيقَتُهَا طَبِيبَةٌ.|Her friend is a doctor.|people
tabib|طَبِيبٌ|ṭabīb|doctor (m)|noun|أَطِبَّاءُ|ط ب ب|الطَّبِيبُ فِي الْمُسْتَشْفَى.|The doctor is in the hospital.|people
maktab|مَكْتَبٌ|maktab|desk; office|noun|مَكَاتِبُ|ك ت ب|الْكِتَابُ عَلَى الْمَكْتَبِ.|The book is on the desk.|possessives
fi|فِي|fī|in|preposition|||الْقَلَمُ فِي الْحَقِيبَةِ.|The pen is in the bag.|prepositions
ala|عَلَى|ʿalā|on|preposition|||الْكِتَابُ عَلَى الطَّاوِلَةِ.|The book is on the table.|prepositions
min|مِنْ|min|from|preposition|||أَنَا مِنَ الرِّيَاضِ.|I'm from Riyadh.|prepositions
ila|إِلَى|ilā|to|preposition|||أَذْهَبُ إِلَى الْمَسْجِدِ.|I go to the mosque.|prepositions
maap|مَعَ|maʿa|with|preposition|||أَنَا مَعَ صَدِيقِي.|I'm with my friend.|prepositions
taht|تَحْتَ|taḥta|under|preposition|||الْقِطَّةُ تَحْتَ السَّرِيرِ.|The cat is under the bed.|prepositions
fawq|فَوْقَ|fawqa|above, over|preposition|||الصُّورَةُ فَوْقَ الْمَكْتَبِ.|The picture is above the desk.|prepositions
haqiba|حَقِيبَةٌ|ḥaqībah|bag|noun|حَقَائِبُ|ح ق ب|الْحَقِيبَةُ عَلَى الْكُرْسِيِّ.|The bag is on the chair.|objects
tawila|طَاوِلَةٌ|ṭāwilah|table|noun|طَاوِلَاتٌ|ط و ل|الطَّاوِلَةُ كَبِيرَةٌ.|The table is big.|objects
kursi|كُرْسِيٌّ|kursiyy|chair|noun|كَرَاسِيُّ|ك ر س|الْكُرْسِيُّ جَدِيدٌ.|The chair is new.|objects
laysa|لَيْسَ|laysa|is not (he)|verb||ل ي س|هُوَ لَيْسَ طَبِيبًا.|He is not a doctor.|negation
lastu|لَسْتُ|lastu|I am not|verb||ل ي س|لَسْتُ مِنْ مِصْرَ.|I'm not from Egypt.|negation
laysat|لَيْسَتْ|laysat|she is not|verb||ل ي س|هِيَ لَيْسَتْ هُنَا.|She isn't here.|negation
arifu|أَعْرِفُ|aʿrifu|I know|verb||ع ر ف|لَا أَعْرِفُ.|I don't know.|negation
afhamu|أَفْهَمُ|afhamu|I understand|verb||ف ه م|عُذْرًا، لَا أَفْهَمُ.|Sorry, I don't understand.|negation
udhran|عُذْرًا|ʿudhran|sorry; excuse me|phrase||ع ذ ر|عُذْرًا، أَيْنَ الْمَسْجِدُ؟|Excuse me, where is the mosque?|negation
atakallamu|أَتَكَلَّمُ|atakallamu|I speak|verb||ك ل م|أَتَكَلَّمُ الْعَرَبِيَّةَ قَلِيلًا.|I speak a little Arabic.|negation
alyawm|الْيَوْمَ|al-yawma|today|adverb||ي و م|أَنَا مَشْغُولٌ الْيَوْمَ.|I'm busy today.|time
ghadan|غَدًا|ghadan|tomorrow|adverb||غ د و|غَدًا أَذْهَبُ إِلَى الْجَامِعَةِ.|Tomorrow I go to the university.|time
ams|أَمْسِ|amsi|yesterday|adverb|||كُنْتُ فِي الْبَيْتِ أَمْسِ.|I was at home yesterday.|time
alan|الْآنَ|al-āna|now|adverb|||أَنَا فِي الْبَيْتِ الْآنَ.|I'm at home now.|time
sabahn|صَبَاحٌ|ṣabāḥ|morning|noun||ص ب ح|أَشْرَبُ الْقَهْوَةَ فِي الصَّبَاحِ.|I drink coffee in the morning.|time
masan|مَسَاءٌ|masāʾ|evening|noun||م س و|أَدْرُسُ فِي الْمَسَاءِ.|I study in the evening.|time
saa|سَاعَةٌ|sāʿah|hour; clock; watch|noun|سَاعَاتٌ|س و ع|كَمِ السَّاعَةُ؟|What time is it?|time
mashghul|مَشْغُولٌ|mashghūl|busy|adjective||ش غ ل|أَنَا مَشْغُولٌ الْيَوْمَ.|I'm busy today.|time
kuntu|كُنْتُ|kuntu|I was|verb||ك و ن|كُنْتُ فِي الْعَمَلِ.|I was at work.|time
ahad|الْأَحَدُ|al-aḥad|Sunday|noun||أ ح د|أَعْمَلُ يَوْمَ الْأَحَدِ.|I work on Sunday.|time
ithnayn|الِاثْنَيْنِ|al-ithnayn|Monday|noun||ث ن ي|أَدْرُسُ يَوْمَ الِاثْنَيْنِ.|I study on Monday.|time
thulatha|الثُّلَاثَاءُ|ath-thulāthāʾ|Tuesday|noun||ث ل ث|أَذْهَبُ إِلَى السُّوقِ يَوْمَ الثُّلَاثَاءِ.|I go to the market on Tuesday.|time
arbiaa|الْأَرْبِعَاءُ|al-arbiʿāʾ|Wednesday|noun||ر ب ع|عِنْدِي دَرْسٌ يَوْمَ الْأَرْبِعَاءِ.|I have a lesson on Wednesday.|time
khamis|الْخَمِيسُ|al-khamīs|Thursday|noun||خ م س|نَلْتَقِي يَوْمَ الْخَمِيسِ.|We meet on Thursday.|time
jumua|الْجُمُعَةُ|al-jumuʿah|Friday|noun||ج م ع|أُصَلِّي فِي الْمَسْجِدِ يَوْمَ الْجُمُعَةِ.|I pray in the mosque on Friday.|time
sabt|السَّبْتُ|as-sabt|Saturday|noun||س ب ت|أَرْتَاحُ يَوْمَ السَّبْتِ.|I rest on Saturday.|time
usbu|أُسْبُوعٌ|usbūʿ|week|noun|أَسَابِيعُ|س ب ع|فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.|There are seven days in a week.|time
qaima|قَائِمَةُ الطَّعَامِ|qāʾimatu ṭ-ṭaʿām|the menu|noun||ق و م|قَائِمَةُ الطَّعَامِ، مِنْ فَضْلِكَ.|The menu, please.|restaurant
hisab|الْحِسَابُ|al-ḥisāb|the bill|noun||ح س ب|الْحِسَابُ، مِنْ فَضْلِكَ.|The bill, please.|restaurant
asir|عَصِيرٌ|ʿaṣīr|juice|noun||ع ص ر|أُرِيدُ عَصِيرَ بُرْتُقَالٍ.|I'd like an orange juice.|restaurant
jaai|جَائِعٌ|jāʾiʿ|hungry|adjective||ج و ع|أَنَا جَائِعٌ جِدًّا.|I'm very hungry.|restaurant
atshan|عَطْشَانُ|ʿaṭshān|thirsty|adjective||ع ط ش|هَلْ أَنْتَ عَطْشَانُ؟|Are you thirsty?|restaurant
naadil|نَادِلٌ|nādil|waiter|noun||ن د ل|النَّادِلُ لَطِيفٌ.|The waiter is kind.|restaurant
uhibbu|أُحِبُّ|uḥibbu|I love, I like|verb||ح ب ب|أُحِبُّ الطَّعَامَ الْعَرَبِيَّ.|I love Arabic food.|restaurant
jiddan|جِدًّا|jiddan|very|adverb||ج د د|الطَّعَامُ لَذِيذٌ جِدًّا.|The food is very delicious.|restaurant
bikam|بِكَمْ هَذَا؟|bikam hādhā?|how much is this?|phrase|||بِكَمْ هَذَا الْقَمِيصُ؟|How much is this shirt?|shopping
riyal|رِيَالٌ|riyāl|riyal|noun|رِيَالَاتٌ||هَذَا بِعَشَرَةِ رِيَالَاتٍ.|This is ten riyals.|shopping
ghali|غَالٍ|ghālin|expensive|adjective||غ ل و|هَذَا غَالٍ جِدًّا!|This is very expensive!|shopping
rakhis|رَخِيصٌ|rakhīṣ|cheap|adjective||ر خ ص|الْخُبْزُ رَخِيصٌ.|Bread is cheap.|shopping
qamis|قَمِيصٌ|qamīṣ|shirt|noun|قُمْصَانٌ|ق م ص|هَذَا الْقَمِيصُ جَمِيلٌ.|This shirt is beautiful.|shopping
ashtari|أَشْتَرِي|ashtarī|I buy|verb||ش ر ي|أَشْتَرِي الْخُبْزَ مِنَ السُّوقِ.|I buy bread from the market.|shopping
tayyib|طَيِّبٌ|ṭayyib|okay; good|adjective||ط ي ب|طَيِّبٌ، شُكْرًا.|Okay, thanks.|shopping
yamin|يَمِينٌ|yamīn|right (direction)|noun||ي م ن|اِذْهَبْ يَمِينًا.|Go right.|directions
yasar|يَسَارٌ|yasār|left (direction)|noun||ي س ر|الْمَسْجِدُ عَلَى الْيَسَارِ.|The mosque is on the left.|directions
amama|أَمَامَ|amāma|in front of|preposition||أ م م|السَّيَّارَةُ أَمَامَ الْبَيْتِ.|The car is in front of the house.|directions
khalfa|خَلْفَ|khalfa|behind|preposition||خ ل ف|الْحَدِيقَةُ خَلْفَ الْمَدْرَسَةِ.|The garden is behind the school.|directions
shari|شَارِعٌ|shāriʿ|street|noun|شَوَارِعُ|ش ر ع|الْمَطْعَمُ فِي هَذَا الشَّارِعِ.|The restaurant is on this street.|directions
mustaqiman|مُسْتَقِيمًا|mustaqīman|straight ahead|adverb||ق و م|اِذْهَبْ مُسْتَقِيمًا.|Go straight ahead.|directions
matar|مَطَارٌ|maṭār|airport|noun|مَطَارَاتٌ|ط ي ر|الْمَطَارُ بَعِيدٌ عَنِ الْمَدِينَةِ.|The airport is far from the city.|directions
idhhab|اِذْهَبْ|idhhab|go! (to a man)|verb||ذ ه ب|اِذْهَبْ يَسَارًا.|Go left.|directions
aktubu|أَكْتُبُ|aktubu|I write|verb||ك ت ب|أَكْتُبُ رِسَالَةً.|I'm writing a letter.|present
aqrau|أَقْرَأُ|aqraʾu|I read|verb||ق ر أ|أَقْرَأُ كِتَابًا.|I'm reading a book.|present
adhhabu|أَذْهَبُ|adhhabu|I go|verb||ذ ه ب|أَذْهَبُ إِلَى الْعَمَلِ.|I go to work.|present
ashrabu|أَشْرَبُ|ashrabu|I drink|verb||ش ر ب|أَشْرَبُ الْمَاءَ.|I drink water.|present
akulu|آكُلُ|ākulu|I eat|verb||أ ك ل|آكُلُ التَّمْرَ.|I eat dates.|present
adrusu|أَدْرُسُ|adrusu|I study|verb||د ر س|أَدْرُسُ الْعَرَبِيَّةَ كُلَّ يَوْمٍ.|I study Arabic every day.|present
amalu|أَعْمَلُ|aʿmalu|I work|verb||ع م ل|أَعْمَلُ فِي شَرِكَةٍ.|I work at a company.|present
ataallamu|أَتَعَلَّمُ|ataʿallamu|I learn|verb||ع ل م|أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.|I'm learning Arabic.|present
askunu|أَسْكُنُ|askunu|I live (somewhere)|verb||س ك ن|أَسْكُنُ فِي الرِّيَاضِ.|I live in Riyadh.|present
taskunu|تَسْكُنُ|taskunu|you live (m); she lives|verb||س ك ن|أَيْنَ تَسْكُنُ؟|Where do you live?|present
taskunina|تَسْكُنِينَ|taskunīna|you live (f)|verb||س ك ن|أَيْنَ تَسْكُنِينَ يَا مَرْيَمُ؟|Where do you live, Maryam?|present
yaskunu|يَسْكُنُ|yaskunu|he lives|verb||س ك ن|جَدِّي يَسْكُنُ مَعَنَا.|My grandfather lives with us.|present
yamalu|يَعْمَلُ|yaʿmalu|he works|verb||ع م ل|أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى.|My father works at the hospital.|present
tadrusu|تَدْرُسُ|tadrusu|she studies; you study (m)|verb||د ر س|أُخْتِي تَدْرُسُ فِي الْجَامِعَةِ.|My sister studies at the university.|present
nadhhabu|نَذْهَبُ|nadhhabu|we go|verb||ذ ه ب|نَذْهَبُ إِلَى الْمَسْجِدِ مَعًا.|We go to the mosque together.|present
astayqizu|أَسْتَيْقِظُ|astayqiẓu|I wake up|verb||ي ق ظ|أَسْتَيْقِظُ مُبَكِّرًا.|I wake up early.|routine
usalli|أُصَلِّي|uṣallī|I pray|verb||ص ل و|أُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ.|I pray Fajr in the mosque.|routine
anamu|أَنَامُ|anāmu|I sleep|verb||ن و م|أَنَامُ فِي السَّاعَةِ الْعَاشِرَةِ.|I sleep at ten o'clock.|routine
futur|فُطُورٌ|fuṭūr|breakfast|noun||ف ط ر|آكُلُ الْفُطُورَ فِي السَّاعَةِ السَّابِعَةِ.|I eat breakfast at seven o'clock.|routine
thumma|ثُمَّ|thumma|then|particle|||أَسْتَيْقِظُ ثُمَّ أُصَلِّي.|I wake up, then I pray.|routine
qabla|قَبْلَ|qabla|before|preposition||ق ب ل|أَشْرَبُ الْقَهْوَةَ قَبْلَ الْعَمَلِ.|I drink coffee before work.|routine
bada|بَعْدَ|baʿda|after|preposition||ب ع د|بَعْدَ الْعَمَلِ أَذْهَبُ إِلَى الْبَيْتِ.|After work I go home.|routine
kullayawm|كُلَّ يَوْمٍ|kulla yawm|every day|phrase||ك ل ل|أَدْرُسُ كُلَّ يَوْمٍ.|I study every day.|routine
mubakkiran|مُبَكِّرًا|mubakkiran|early|adverb||ب ك ر|أَسْتَيْقِظُ مُبَكِّرًا.|I wake up early.|routine
dhahabtu|ذَهَبْتُ|dhahabtu|I went|verb||ذ ه ب|ذَهَبْتُ إِلَى السُّوقِ أَمْسِ.|I went to the market yesterday.|past
akaltu|أَكَلْتُ|akaltu|I ate|verb||أ ك ل|أَكَلْتُ الْفُطُورَ.|I ate breakfast.|past
sharibtu|شَرِبْتُ|sharibtu|I drank|verb||ش ر ب|شَرِبْتُ الْقَهْوَةَ.|I drank coffee.|past
katabtu|كَتَبْتُ|katabtu|I wrote|verb||ك ت ب|كَتَبْتُ رِسَالَةً لِصَدِيقِي.|I wrote a letter to my friend.|past
qaratu|قَرَأْتُ|qaraʾtu|I read (past)|verb||ق ر أ|قَرَأْتُ الْكِتَابَ.|I read the book.|past
darastu|دَرَسْتُ|darastu|I studied|verb||د ر س|دَرَسْتُ فِي الْمَكْتَبَةِ.|I studied in the library.|past
zurtu|زُرْتُ|zurtu|I visited|verb||ز و ر|زُرْتُ جَدِّي أَمْسِ.|I visited my grandfather yesterday.|past
rajatu|رَجَعْتُ|rajaʿtu|I came back|verb||ر ج ع|رَجَعْتُ إِلَى الْبَيْتِ مُتَأَخِّرًا.|I came back home late.|past
maktaba|مَكْتَبَةٌ|maktabah|library; bookshop|noun|مَكْتَبَاتٌ|ك ت ب|الْمَكْتَبَةُ قَرِيبَةٌ.|The library is near.|places
dhahaba|ذَهَبَ|dhahaba|he went|verb||ذ ه ب|ذَهَبَ أَخِي إِلَى الْعَمَلِ.|My brother went to work.|past
dhahabat|ذَهَبَتْ|dhahabat|she went|verb||ذ ه ب|ذَهَبَتْ أُمِّي إِلَى السُّوقِ.|My mother went to the market.|past
kataba|كَتَبَ|kataba|he wrote|verb||ك ت ب|كَتَبَ أَخِي رِسَالَةً.|My brother wrote a letter.|past
katabat|كَتَبَتْ|katabat|she wrote|verb||ك ت ب|كَتَبَتْ أُخْتِي قِصَّةً.|My sister wrote a story.|past
safara|سَافَرَ|sāfara|he travelled|verb||س ف ر|سَافَرَ أَبِي إِلَى الْقَاهِرَةِ.|My father travelled to Cairo.|past
safarat|سَافَرَتْ|sāfarat|she travelled|verb||س ف ر|سَافَرَتْ صَدِيقَتِي إِلَى لُنْدُنَ.|My friend travelled to London.|past
risala|رِسَالَةٌ|risālah|letter; message|noun|رَسَائِلُ|ر س ل|كَتَبْتُ رِسَالَةً.|I wrote a letter.|past
hadiqa|حَدِيقَةٌ|ḥadīqah|garden; park|noun|حَدَائِقُ|ح د ق|الْأَوْلَادُ فِي الْحَدِيقَةِ.|The children are in the park.|places
layl|لَيْلٌ|layl|night|noun|لَيَالٍ|ل ي ل|الْقَمَرُ جَمِيلٌ فِي اللَّيْلِ.|The moon is beautiful at night.|time
nahar|نَهَارٌ|nahār|daytime|noun||ن ه ر|الْجَوُّ حَارٌّ فِي النَّهَارِ.|It's hot in the daytime.|time
sharika|شَرِكَةٌ|sharikah|company|noun|شَرِكَاتٌ|ش ر ك|أَعْمَلُ فِي شَرِكَةٍ كَبِيرَةٍ.|I work at a big company.|places
amal|عَمَلٌ|ʿamal|work; job|noun|أَعْمَالٌ|ع م ل|أَذْهَبُ إِلَى الْعَمَلِ.|I go to work.|places
qissa|قِصَّةٌ|qiṣṣah|story|noun|قِصَصٌ|ق ص ص|هَذِهِ قِصَّةٌ جَمِيلَةٌ.|This is a beautiful story.|objects
qitta|قِطَّةٌ|qiṭṭah|cat|noun|قِطَطٌ|ق ط ط|الْقِطَّةُ تَحْتَ السَّرِيرِ.|The cat is under the bed.|objects
jaww|الْجَوُّ|al-jaww|the weather|noun||ج و و|الْجَوُّ جَمِيلٌ الْيَوْمَ.|The weather is nice today.|time
harr|حَارٌّ|ḥārr|hot|adjective||ح ر ر|الْجَوُّ حَارٌّ الْيَوْمَ.|It's hot today.|adjectives
barid|بَارِدٌ|bārid|cold|adjective||ب ر د|الْمَاءُ بَارِدٌ.|The water is cold.|adjectives
sahl|سَهْلٌ|sahl|easy|adjective||س ه ل|الدَّرْسُ سَهْلٌ.|The lesson is easy.|adjectives
sab|صَعْبٌ|ṣaʿb|difficult|adjective||ص ع ب|السُّؤَالُ صَعْبٌ.|The question is difficult.|adjectives
`);

addWords("saudi", `
sa_hala|هَلَا|halā|hi! (warm, everyday)|phrase|||هَلَا! كَيْفَك؟|Hi! How are you?|sa_greet
sa_halawalla|هَلَا وَاللهْ|halā wallāh|hey, great to see you|phrase|||هَلَا وَاللهْ يَا خَالِد!|Hey, great to see you, Khalid!|sa_greet
sa_kefak|كَيْفَك؟|kēfak?|how are you? (to a man)|phrase|||هَلَا، كَيْفَك؟|Hi, how are you?|sa_greet
sa_kefik|كَيْفِك؟|kēfik?|how are you? (to a woman)|phrase|||هَلَا نُورَة، كَيْفِك؟|Hi Noura, how are you?|sa_greet
sa_shlonak|شْلُونَك؟|shlōnak?|how are you? (to a man, Najdi style)|phrase|||شْلُونَك؟ عَسَاك طَيِّب؟|How are you? Hope you're well?|sa_greet
sa_wish|وِشْ أَخْبَارَك؟|wish akhbārak?|what's new with you? (to a man)|phrase|||وِشْ أَخْبَارَك؟ مِنْ زَمَان!|What's new? It's been ages!|sa_greet
sa_zen|زَيْن|zēn|good, fine|adjective|||أَنَا زَيْن، الْحَمْدُ لِلّٰه.|I'm good, praise God.|sa_polite
sa_tamam|تَمَام|tamām|fine, all good|adjective|||كُلّ شَيّ تَمَام.|Everything's fine.|sa_polite
sa_mashkur|مَشْكُور|mashkūr|thanks (to a man)|phrase|||مَشْكُور يَا أَخُوي.|Thanks, brother.|sa_polite
sa_yatik|يِعْطِيك الْعَافْيَة|yiʿṭīk al-ʿāfyah|thank you (for your effort)|phrase|||يِعْطِيك الْعَافْيَة عَلَى الْقَهْوَة.|Thank you for the coffee.|sa_polite
sa_yafik|اللهْ يِعَافِيك|allāh yiʿāfīk|reply to يِعْطِيك الْعَافْيَة|phrase|||— يِعْطِيك الْعَافْيَة. — اللهْ يِعَافِيك.|— Thank you. — And you.|sa_polite
sa_adi|عَادِي|ʿādī|no problem; it's fine|phrase|||— آسِف! — عَادِي، وَلَا يْهِمَّك.|— Sorry! — No problem, don't worry.|sa_polite
sa_abgha|أَبْغَى|abghā|I want|verb|||أَبْغَى قَهْوَة لَوْ سَمَحْت.|I'd like a coffee, please.|sa_needs
sa_wen|وِين؟|wēn?|where?|question|||وِين الْمَسْجِد؟|Where's the mosque?|sa_needs
sa_bikam|بِكَمْ ذَا؟|bikam dhā?|how much is this?|phrase|||بِكَمْ ذَا الثُّوب؟|How much is this thobe?|sa_needs
sa_eh|إِيه|ēh|yes|particle|||إِيه، أَبْغَاه.|Yes, I want it.|sa_needs
sa_yalla|يَلَّا|yallā|come on; let's go|phrase|||يَلَّا نِمْشِي!|Come on, let's go!|sa_needs
sa_insha|إِنْ شَاءَ اللهْ|in shāʾ allāh|God willing|phrase|||أَشُوفَك بُكْرَة إِنْ شَاءَ اللهْ.|See you tomorrow, God willing.|sa_needs
sa_bukra|بُكْرَة|bukrah|tomorrow|adverb|||نِتْقَابَل بُكْرَة.|We'll meet tomorrow.|sa_needs
sa_law|لَوْ سَمَحْت|law samaḥt|please; excuse me (to a man)|phrase|||لَوْ سَمَحْت، وِين الصَّيْدَلِيَّة؟|Excuse me, where's the pharmacy?|sa_needs
`);

addWords("quran", `
q_bism|بِسْمِ|bismi|in the name of|phrase||س م و|بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ|In the name of Allah, the All-Merciful, the Ever-Merciful|fatiha
q_allah|اللَّهِ|allāh|Allah (God)|noun||أ ل ه|الْحَمْدُ لِلَّهِ|All praise belongs to Allah|fatiha
q_rahman|الرَّحْمَٰنِ|ar-raḥmān|the All-Merciful|noun||ر ح م|الرَّحْمَٰنِ الرَّحِيمِ|the All-Merciful, the Ever-Merciful|fatiha
q_rahim|الرَّحِيمِ|ar-raḥīm|the Ever-Merciful|noun||ر ح م|الرَّحْمَٰنِ الرَّحِيمِ|the All-Merciful, the Ever-Merciful|fatiha
q_hamd|الْحَمْدُ|al-ḥamd|praise|noun||ح م د|الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ|All praise belongs to Allah, Lord of all the worlds|fatiha
q_rabb|رَبِّ|rabb|Lord|noun|أَرْبَابٌ|ر ب ب|رَبِّ الْعَالَمِينَ|Lord of all the worlds|fatiha
q_alamin|الْعَالَمِينَ|al-ʿālamīn|the worlds (all creation)|noun||ع ل م|رَبِّ الْعَالَمِينَ|Lord of all the worlds|fatiha
q_malik|مَالِكِ|māliki|Master; Owner|noun||م ل ك|مَالِكِ يَوْمِ الدِّينِ|Master of the Day of Judgement|fatiha
q_yawm|يَوْمِ|yawm|day|noun|أَيَّامٌ|ي و م|يَوْمِ الدِّينِ|the Day of Judgement|fatiha
q_din|الدِّينِ|ad-dīn|judgement; religion|noun||د ي ن|مَالِكِ يَوْمِ الدِّينِ|Master of the Day of Judgement|fatiha
q_iyyaka|إِيَّاكَ|iyyāka|You alone|pronoun|||إِيَّاكَ نَعْبُدُ|You alone we worship|fatiha
q_nabudu|نَعْبُدُ|naʿbudu|we worship|verb||ع ب د|إِيَّاكَ نَعْبُدُ|You alone we worship|fatiha
q_nastain|نَسْتَعِينُ|nastaʿīnu|we ask for help|verb||ع و ن|وَإِيَّاكَ نَسْتَعِينُ|and You alone we ask for help|fatiha
q_ihdina|اهْدِنَا|ihdinā|guide us|verb||ه د ي|اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ|Guide us to the straight path|fatiha
q_sirat|الصِّرَاطَ|aṣ-ṣirāṭ|the path|noun||ص ر ط|الصِّرَاطَ الْمُسْتَقِيمَ|the straight path|fatiha
q_mustaqim|الْمُسْتَقِيمَ|al-mustaqīm|the straight|adjective||ق و م|الصِّرَاطَ الْمُسْتَقِيمَ|the straight path|fatiha
q_alladhina|الَّذِينَ|alladhīna|those who|pronoun|||صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ|the path of those You have blessed|fatiha
q_anamta|أَنْعَمْتَ|anʿamta|You have blessed|verb||ن ع م|أَنْعَمْتَ عَلَيْهِمْ|You have blessed them|fatiha
q_alayhim|عَلَيْهِمْ|ʿalayhim|upon them|phrase|||أَنْعَمْتَ عَلَيْهِمْ|You have blessed them|fatiha
q_ghayr|غَيْرِ|ghayri|not; other than|particle||غ ي ر|غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ|not of those who earned anger|fatiha
q_maghdub|الْمَغْضُوبِ|al-maghḍūb|those who earned anger|noun||غ ض ب|غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ|not of those who earned anger|fatiha
q_dallin|الضَّالِّينَ|aḍ-ḍāllīn|those who went astray|noun||ض ل ل|وَلَا الضَّالِّينَ|nor of those who went astray|fatiha
q_qul|قُلْ|qul|say!|verb||ق و ل|قُلْ هُوَ اللَّهُ أَحَدٌ|Say: He is Allah, One|ikhlas
q_ahad|أَحَدٌ|aḥad|One; anyone|noun||أ ح د|قُلْ هُوَ اللَّهُ أَحَدٌ|Say: He is Allah, One|ikhlas
q_samad|الصَّمَدُ|aṣ-ṣamad|the Eternal Refuge (on whom all depend)|noun||ص م د|اللَّهُ الصَّمَدُ|Allah, the Eternal Refuge|ikhlas
q_lam|لَمْ|lam|did not|particle|||لَمْ يَلِدْ وَلَمْ يُولَدْ|He did not beget, nor was He born|ikhlas
q_yalid|يَلِدْ|yalid|beget; give birth|verb||و ل د|لَمْ يَلِدْ|He did not beget|ikhlas
q_yulad|يُولَدْ|yūlad|be born|verb||و ل د|وَلَمْ يُولَدْ|nor was He born|ikhlas
q_yakun|يَكُنْ|yakun|be|verb||ك و ن|وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ|and there is none equal to Him|ikhlas
q_kufuwan|كُفُوًا|kufuwan|equal; comparable|noun||ك ف أ|وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ|and there is none equal to Him|ikhlas
q_asr|الْعَصْرِ|al-ʿaṣr|time; the afternoon|noun||ع ص ر|وَالْعَصْرِ|By time|asr
q_insan|الْإِنْسَانَ|al-insān|humankind; a human being|noun||أ ن س|إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ|Humankind is surely in loss|asr
q_khusr|خُسْرٍ|khusr|loss|noun||خ س ر|لَفِي خُسْرٍ|surely in loss|asr
q_illa|إِلَّا|illā|except|particle|||إِلَّا الَّذِينَ آمَنُوا|except those who believe|asr
q_amanu|آمَنُوا|āmanū|they believed|verb||أ م ن|الَّذِينَ آمَنُوا|those who believe|asr
q_amilu|عَمِلُوا|ʿamilū|they did|verb||ع م ل|وَعَمِلُوا الصَّالِحَاتِ|and do good deeds|asr
q_salihat|الصَّالِحَاتِ|aṣ-ṣāliḥāt|good deeds|noun||ص ل ح|وَعَمِلُوا الصَّالِحَاتِ|and do good deeds|asr
q_tawasaw|تَوَاصَوْا|tawāṣaw|they urged one another|verb||و ص ي|وَتَوَاصَوْا بِالْحَقِّ|and urge one another to the truth|asr
q_haqq|الْحَقِّ|al-ḥaqq|the truth|noun||ح ق ق|بِالْحَقِّ|to the truth|asr
q_sabr|الصَّبْرِ|aṣ-ṣabr|patience|noun||ص ب ر|بِالصَّبْرِ|to patience|asr
`);

/* ---------- The alphabet ---------- */
const LETTERS = [
["ا","alif","أَلِف","ā / a","A long “aa”, or a seat for hamza. Never joins to the letter after it.","بَاب","bāb","door"],
["ب","bāʾ","بَاء","b","Like English b.","بَيْت","bayt","house"],
["ت","tāʾ","تَاء","t","A light t, tongue just behind the top teeth.","تَمْر","tamr","dates"],
["ث","thāʾ","ثَاء","th","Like “th” in “think” — tongue between the teeth.","ثَوْب","thawb","thobe"],
["ج","jīm","جِيم","j","Like j in “jam”.","جَمَل","jamal","camel"],
["ح","ḥāʾ","حَاء","ḥ","A strong, breathy h pushed from the middle of the throat.","حَلِيب","ḥalīb","milk"],
["خ","khāʾ","خَاء","kh","Like “ch” in Scottish “loch”.","خُبْز","khubz","bread"],
["د","dāl","دَال","d","Like English d. Never joins to the letter after it.","دَرْس","dars","lesson"],
["ذ","dhāl","ذَال","dh","Like “th” in “this”. Never joins to the letter after it.","ذَهَب","dhahab","gold"],
["ر","rāʾ","رَاء","r","A tapped or rolled r. Never joins to the letter after it.","رَجُل","rajul","man"],
["ز","zāy","زَاي","z","Like English z. Never joins to the letter after it.","زَيْت","zayt","oil"],
["س","sīn","سِين","s","Like English s.","سَمَك","samak","fish"],
["ش","shīn","شِين","sh","Like “sh” in “ship”.","شَمْس","shams","sun"],
["ص","ṣād","صَاد","ṣ","A heavy s: tongue low, back of the tongue raised.","صَبَاح","ṣabāḥ","morning"],
["ض","ḍād","ضَاد","ḍ","A heavy d — Arabic is called “the language of ḍād”.","ضَيْف","ḍayf","guest"],
["ط","ṭāʾ","طَاء","ṭ","A heavy t.","طَالِب","ṭālib","student"],
["ظ","ẓāʾ","ظَاء","ẓ","A heavy “th” as in “this”.","ظُهْر","ẓuhr","noon"],
["ع","ʿayn","عَيْن","ʿ","A tight, voiced sound squeezed from the throat.","عَيْن","ʿayn","eye"],
["غ","ghayn","غَيْن","gh","Like a French r — a soft gargle.","غُرْفَة","ghurfa","room"],
["ف","fāʾ","فَاء","f","Like English f.","فِيل","fīl","elephant"],
["ق","qāf","قَاف","q","A deep k from the very back of the throat.","قَلَم","qalam","pen"],
["ك","kāf","كَاف","k","Like English k.","كِتَاب","kitāb","book"],
["ل","lām","لَام","l","Like English l.","لَيْمُون","laymūn","lemon"],
["م","mīm","مِيم","m","Like English m.","مَاء","māʾ","water"],
["ن","nūn","نُون","n","Like English n.","نُور","nūr","light"],
["ه","hāʾ","هَاء","h","A light h, as in “hat”.","هِلَال","hilāl","crescent moon"],
["و","wāw","وَاو","w / ū","w as in “wet”, or a long “oo”. Never joins to the letter after it.","وَرْدَة","warda","rose"],
["ي","yāʾ","يَاء","y / ī","y as in “yes”, or a long “ee”.","يَد","yad","hand"]
];
const NONJOIN = "ادذرزو";

/* Short-vowel syllables for reading drills */
const HARAKAT = [["َ","a","fatḥa"],["ِ","i","kasra"],["ُ","u","ḍamma"]];

/* The signs lesson: read and choose the transliteration */
const SIGN_ITEMS = [
 ["بَابٌ","bābun",["babun","būbun","bībun"]],
 ["نُورٌ","nūrun",["nārun","nīrun","nurun"]],
 ["بَيْتٌ","baytun",["bātun","bītun","bayatun"]],
 ["مُحَمَّدٌ","muḥammadun",["muḥamadun","maḥmūdun","muḥammidun"]],
 ["أُمٌّ","ummun",["umun","ammun","immun"]],
 ["كِتَابًا","kitāban",["kitābun","kitābin","kutuban"]],
 ["مَدْرَسَةٌ","madrasatun",["madrasun","mudarrisun","madārisu"]],
 ["الشَّمْسُ","ash-shamsu",["al-shamsu","ash-shumsu","as-samsu"]],
 ["الْقَمَرُ","al-qamaru",["aq-qamaru","al-kamaru","al-qamiru"]],
 ["عَلَى","ʿalā",["ʿulā","ʿalī","ʿilā"]]
];
const SIGN_NOTES = [
 {t:"Long vowels",body:["A short vowel followed by its matching letter becomes long: fatḥa + ا = ā, kasra + ي = ī, ḍamma + و = ū."],ex:[["بَا","bā"],["بِي","bī"],["بُو","bū"],["نُور","nūr — light"]]},
 {t:"Sukūn ( ْ ) and shadda ( ّ )",body:["Sukūn means “no vowel”: بَيْت = bayt.","Shadda doubles the letter: مُحَمَّد = muḥammad, أُمّ = umm."],ex:[["قَلْبٌ","qalbun — heart"],["مُحَمَّدٌ","muḥammadun"]]},
 {t:"Tanwīn: -un, -an, -in",body:["A doubled vowel sign at the end of a word adds -n: ـٌ = -un, ـً = -an (usually written with an extra ا), ـٍ = -in. It marks an indefinite noun (“a book”)."],ex:[["كِتَابٌ","kitābun"],["كِتَابًا","kitāban"],["كِتَابٍ","kitābin"]]},
 {t:"ة, hamza and ى",body:["ة (tāʾ marbūṭa) ends many feminine words. It sounds like -a, or -at when a vowel follows: مَدْرَسَة = madrasa.","ء (hamza) is a short catch in the throat. It can sit on ا, و or ي: سَأَلَ = saʾala.","ى at the end of a word is a long ā: عَلَى = ʿalā."],ex:[["مَدْرَسَةٌ","madrasatun"],["سَأَلَ","saʾala — he asked"],["عَلَى","ʿalā — on"]]},
 {t:"The: الْ — sun and moon letters",body:["الْ means “the”. Before moon letters you hear the l: الْقَمَر = al-qamar.","Before sun letters (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) the l disappears and the letter doubles: الشَّمْس = ash-shams."],ex:[["الْقَمَرُ","al-qamaru — the moon"],["الشَّمْسُ","ash-shamsu — the sun"]]}
];

/* ---------- Pronunciation help ---------- */
const TIPS = {
 "ع":"Tighten the muscles deep in your throat, as if starting a very gentle gag, and add voice. It isn’t a vowel or a stop — practise عَ عِ عُ slowly.",
 "ح":"Push air hard from the middle of your throat, like breathing on glasses but tighter. No scraping — that would be خ.",
 "خ":"Scrape the back of your tongue against the soft palate, like “loch” or German “Bach”.",
 "غ":"The voiced partner of خ: a gentle gargle, like a French r.",
 "ق":"Like k but much further back: touch the very back of your tongue to the uvula. Compare قَلْب (heart) with كَلْب (dog).",
 "ص":"Say s with the tongue low and the back of the tongue raised; the vowels next to it sound darker. Compare صَيْف (summer) with سَيْف (sword).",
 "ض":"A heavy d: the same tongue shape as ص, with voice. Keep the vowels after it full and dark.",
 "ط":"A heavy t: tongue on the ridge behind the teeth, back of the tongue raised. Compare طِين (clay) with تِين (figs).",
 "ظ":"A heavy “th” (as in “this”): tongue between the teeth, back of the tongue raised.",
 "ث":"Put the tip of your tongue between your teeth and blow: “th” in “think” — never s or t.",
 "ذ":"Tongue between the teeth, with voice: “th” in “this” — never z or d.",
 "ر":"Tap or roll the tip of the tongue once or twice — never the English r.",
 "ه":"A light h, as in “hat”. Even at the end of a word you should hear it softly.",
 "ء":"A small catch in the throat, like the break in “uh-oh”."
};
const HARD = ["ع","ح","خ","غ","ق","ص","ض","ط","ظ","ث","ذ","ر","ه","ء"];
const CONFUSE = {"ق":"كءاغ","ص":"س","ض":"دظذ","ط":"ت","ظ":"ذزض","ع":"اءأ","ح":"هخ","خ":"حك","غ":"رق","ث":"ست","ذ":"زد","ه":"ح","ء":"ع"};
const PAIRS = [
 ["قَلْب","heart","كَلْب","dog","ق"],
 ["صَيْف","summer","سَيْف","sword","ص"],
 ["طِين","clay","تِين","figs","ط"],
 ["حَال","state","خَال","maternal uncle","ح"],
 ["سَعَلَ","he coughed","سَأَلَ","he asked","ع"],
 ["عَلَم","flag","أَلَم","pain","ع"],
 ["ضَلَّ","went astray","دَلَّ","showed the way","ض"],
 ["ثَوْب","thobe","تَوْب","repentance","ث"]
];

/* ---------- Grammar library (verified) ---------- */
const GRAM = {
nominal:{lv:"b",t:"Sentences without “is”",
 body:["In the present tense Arabic has no word for “am / is / are”. Put the two parts side by side: أَنَا طَالِبٌ = “I (am) a student”.","To ask a yes/no question, start with هَلْ: هَلْ أَنْتَ طَالِبٌ؟ = “Are you a student?”"],
 ex:[["أَنَا طَالِبٌ.","I am a student."],["هِيَ طَالِبَةٌ.","She is a student."],["هَلْ أَنْتَ طَالِبٌ؟","Are you a student?"]],
 q:[{q:"“I am a student” is:",o:["أَنَا طَالِبٌ.","أَنَا هُوَ طَالِبٌ.","طَالِبٌ هُوَ أَنَا.","أَنَا كَانَ طَالِبٌ."],a:0,why:"No word for “am” is needed: أَنَا + طَالِبٌ."},
    {q:"“Are you a student?” starts with:",o:["هَلْ","مَا","مَنْ","لَا"],a:0,why:"هَلْ turns a sentence into a yes/no question."}]},
pronouns:{lv:"b",t:"Personal pronouns",
 body:["Arabic has different words for “you” depending on who you talk to: أَنْتَ (anta) to a man, أَنْتِ (anti) to a woman, أَنْتُمْ (antum) to a group.","There is no word for “is” in the present: هُوَ طَالِبٌ simply means “he (is) a student”."],
 ex:[["أَنَا","I"],["أَنْتَ","you (m)"],["أَنْتِ","you (f)"],["هُوَ","he"],["هِيَ","she"],["نَحْنُ","we"],["أَنْتُمْ","you (plural)"],["هُمْ","they"]],table:1,
 q:[{q:"“She is a doctor”:",o:["هِيَ طَبِيبَةٌ.","هُوَ طَبِيبَةٌ.","أَنْتِ طَبِيبَةٌ.","هِيَ طَبِيبٌ."],a:0,why:"هِيَ = she, and طَبِيبَة is the feminine form."},
    {q:"Which pronoun means “we”?",o:["نَحْنُ","هُمْ","أَنْتُمْ","أَنَا"],a:0},
    {q:"Talking to a woman, “you” is:",o:["أَنْتِ","أَنْتَ","أَنْتُمْ","هِيَ"],a:0,why:"أَنْتِ (anti) with kasra is for a woman."}]},
gender:{lv:"b",t:"Masculine and feminine",
 body:["Every noun is masculine or feminine. Most feminine nouns end in ة (tāʾ marbūṭa): سَيَّارَة, مَدْرَسَة, طَالِبَة.","Use هَذَا (“this”) for masculine nouns and هَذِهِ for feminine ones.","Some feminine words have no ة — for example أُمّ (mother), شَمْس (sun) and most names of cities and countries."],
 ex:[["هَذَا كِتَابٌ.","This is a book."],["هَذِهِ سَيَّارَةٌ.","This is a car."],["طَالِبٌ / طَالِبَةٌ","student (m / f)"]],
 q:[{q:"Choose: ___ مَدْرَسَةٌ.",o:["هَذِهِ","هَذَا"],a:0,why:"مَدْرَسَة ends in ة, so it is feminine."},
    {q:"Which word is feminine?",o:["سَيَّارَةٌ","قَلَمٌ","بَيْتٌ","كِتَابٌ"],a:0},
    {q:"Choose: ___ قَلَمٌ.",o:["هَذَا","هَذِهِ"],a:0,why:"قَلَم is masculine."}]},
definite:{lv:"b",t:"“The”: the article الْ",
 body:["Add الْ to the front of a noun to make it definite: كِتَاب (a book) → الْكِتَاب (the book). A definite noun loses its tanwīn: كِتَابٌ → الْكِتَابُ.","With “sun letters” (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) the ل is silent and the next letter is doubled: الشَّمْس = ash-shams.","With “moon letters” (all the others) you pronounce the ل: الْقَمَر = al-qamar."],
 ex:[["الشَّمْسُ","ash-shamsu — the sun"],["الْقَمَرُ","al-qamaru — the moon"],["الرَّجُلُ","ar-rajulu — the man"],["الْبَيْتُ","al-baytu — the house"]],
 q:[{q:"How is النُّورُ pronounced?",o:["an-nūru","al-nūru","al-nuru","nūrun"],a:0,why:"ن is a sun letter, so the ل is silent."},
    {q:"“The book”:",o:["الْكِتَابُ","كِتَابٌ","الْكِتَابٌ","كِتَابُ"],a:0,why:"A noun with الْ has no tanwīn."},
    {q:"Which word starts with a sun letter?",o:["الدَّرْسُ","الْبَابُ","الْقَلَمُ","الْوَلَدُ"],a:0,why:"د is a sun letter: ad-darsu."}]},
demonstratives:{lv:"b",t:"This and that",
 body:["هَذَا = this (m) · هَذِهِ = this (f) · ذَلِكَ = that (m) · تِلْكَ = that (f).","هَؤُلَاءِ = these (for people).","هَذَا كِتَابٌ = “this is a book”, but هَذَا الْكِتَابُ = “this book”."],
 ex:[["ذَلِكَ بَيْتٌ كَبِيرٌ.","That is a big house."],["تِلْكَ مَدْرَسَتِي.","That is my school."],["هَؤُلَاءِ طُلَّابٌ.","These are students."]],
 q:[{q:"“That (f) is my car”:",o:["تِلْكَ سَيَّارَتِي.","ذَلِكَ سَيَّارَتِي.","هَذَا سَيَّارَتِي.","هَؤُلَاءِ سَيَّارَتِي."],a:0},
    {q:"“This book is new”:",o:["هَذَا الْكِتَابُ جَدِيدٌ.","هَذَا كِتَابٌ جَدِيدٌ.","هَذِهِ الْكِتَابُ جَدِيدٌ.","هَذَا الْكِتَابُ الْجَدِيدُ."],a:0,why:"هَذَا الْكِتَابُ = “this book”, then the description."}]},
adjectives:{lv:"b",t:"Describing words",
 body:["Adjectives come after the noun: بَيْتٌ كَبِيرٌ = a big house.","They match the noun: a feminine noun takes a feminine adjective with ة: سَيَّارَةٌ كَبِيرَةٌ.","For “the house is big”, the noun takes الْ and the adjective doesn’t: الْبَيْتُ كَبِيرٌ."],
 ex:[["بَيْتٌ كَبِيرٌ","a big house"],["سَيَّارَةٌ صَغِيرَةٌ","a small car"],["الْمَدِينَةُ جَمِيلَةٌ.","The city is beautiful."]],
 q:[{q:"“A beautiful city”:",o:["مَدِينَةٌ جَمِيلَةٌ","جَمِيلَةٌ مَدِينَةٌ","مَدِينَةٌ جَمِيلٌ","الْمَدِينَةُ جَمِيلٌ"],a:0},
    {q:"“The house is old”:",o:["الْبَيْتُ قَدِيمٌ.","بَيْتٌ قَدِيمٌ.","الْبَيْتُ الْقَدِيمُ.","قَدِيمٌ الْبَيْتُ."],a:0,why:"Noun with الْ + adjective without الْ makes a sentence."}]},
possessives:{lv:"b",t:"My, your, his, her",
 body:["Possession is shown with endings on the noun: ـِي my · ـُكَ your (m) · ـُكِ your (f) · ـُهُ his · ـُهَا her · ـُنَا our.","Words ending in ة change it to ت before an ending: غُرْفَة → غُرْفَتِي (my room)."],
 ex:[["كِتَابِي","my book"],["كِتَابُكَ","your book (m)"],["كِتَابُكِ","your book (f)"],["كِتَابُهُ","his book"],["كِتَابُهَا","her book"],["كِتَابُنَا","our book"]],table:1,
 q:[{q:"“Her room”:",o:["غُرْفَتُهَا","غُرْفَتُهُ","غُرْفَتِي","غُرْفَةُهَا"],a:0,why:"ة becomes ت, then ـُهَا."},
    {q:"“His phone”:",o:["هَاتِفُهُ","هَاتِفُهَا","هَاتِفُكَ","هَاتِفِي"],a:0},
    {q:"“Our house”:",o:["بَيْتُنَا","بَيْتُهُمْ","بَيْتِي","بَيْتُكُمْ"],a:0}]},
prepositions:{lv:"b",t:"Prepositions",
 body:["فِي in · عَلَى on · مِنْ from · إِلَى to · مَعَ with · تَحْتَ under · فَوْقَ above · عِنْدَ at, with (someone).","The noun after a preposition takes the genitive ending ـِ (-i): فِي الْبَيْتِ, عَلَى الطَّاوِلَةِ."],
 ex:[["فِي الْبَيْتِ","in the house"],["عَلَى الطَّاوِلَةِ","on the table"],["إِلَى الْمَسْجِدِ","to the mosque"],["مَعَ صَدِيقِي","with my friend"]],
 q:[{q:"“The cat is under the table”: الْقِطَّةُ ___ الطَّاوِلَةِ.",o:["تَحْتَ","فَوْقَ","إِلَى","مِنْ"],a:0},
    {q:"Which is correct?",o:["فِي الْبَيْتِ","فِي الْبَيْتُ","فِي الْبَيْتَ","فِي بَيْتٌ"],a:0,why:"Nouns after prepositions take ـِ (genitive)."}]},
negation:{lv:"b",t:"Saying “not”",
 body:["To say “am / is / are not”, use لَيْسَ. It changes with the person: لَسْتُ (I am not), لَسْتَ (you are not), لَيْسَ (he is not), لَيْسَتْ (she is not).","After لَيْسَ the description takes ـًا: هُوَ لَيْسَ طَبِيبًا.","To make a present-tense verb negative, put لَا in front: لَا أَعْرِفُ (I don’t know)."],
 ex:[["أَنَا لَسْتُ مِنْ مِصْرَ.","I am not from Egypt."],["هِيَ لَيْسَتْ هُنَا.","She is not here."],["لَا أَفْهَمُ.","I don’t understand."]],
 q:[{q:"“I am not a doctor”: أَنَا ___ طَبِيبًا.",o:["لَسْتُ","لَيْسَ","لَيْسَتْ","لَا"],a:0,why:"لَسْتُ is the “I” form of لَيْسَ."},
    {q:"“I don’t drink coffee”:",o:["لَا أَشْرَبُ الْقَهْوَةَ.","لَيْسَ أَشْرَبُ الْقَهْوَةَ.","أَشْرَبُ لَا الْقَهْوَةَ.","لَا الْقَهْوَةَ أَشْرَبُ."],a:0,why:"Put لَا directly before a present-tense verb."}]},
questions:{lv:"b",t:"Question words",
 body:["مَا what (before nouns) · مَاذَا what (before verbs) · مَنْ who · أَيْنَ where · مَتَى when · كَيْفَ how · كَمْ how many · لِمَاذَا why.","For yes/no questions put هَلْ at the start: هَلْ أَنْتَ طَالِبٌ؟","Don’t mix up مَنْ (man, “who?”) and مِنْ (min, “from”)."],
 ex:[["مَا هَذَا؟","What is this?"],["مَاذَا تَشْرَبُ؟","What are you drinking?"],["هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ؟","Do you speak Arabic?"]],
 q:[{q:"“Who is this?”:",o:["مَنْ هَذَا؟","مِنْ هَذَا؟","مَا هَذَا؟","أَيْنَ هَذَا؟"],a:0},
    {q:"“What do you want?”:",o:["مَاذَا تُرِيدُ؟","مَتَى تُرِيدُ؟","أَيْنَ تُرِيدُ؟","لِمَاذَا تُرِيدُ؟"],a:0,why:"مَاذَا is “what” before a verb."}]},
present:{lv:"i",t:"The present tense",
 body:["Present-tense verbs add a prefix (and sometimes an ending) to the root. With كَتَبَ (write): أَـ for I, تَـ for you and she, يَـ for he, نَـ for we.","The same form means “I write” and “I am writing”."],
 ex:[["أَنَا أَكْتُبُ","I write"],["أَنْتَ تَكْتُبُ","you (m) write"],["أَنْتِ تَكْتُبِينَ","you (f) write"],["هُوَ يَكْتُبُ","he writes"],["هِيَ تَكْتُبُ","she writes"],["نَحْنُ نَكْتُبُ","we write"],["أَنْتُمْ تَكْتُبُونَ","you (pl.) write"],["هُمْ يَكْتُبُونَ","they write"]],table:1,
 q:[{q:"“She studies”: هِيَ ___",o:["تَدْرُسُ","يَدْرُسُ","أَدْرُسُ","نَدْرُسُ"],a:0,why:"تَـ is used for “she”."},
    {q:"“We go”:",o:["نَذْهَبُ","يَذْهَبُونَ","تَذْهَبُ","أَذْهَبُ"],a:0,why:"نَـ means “we”."},
    {q:"“You (f) write”:",o:["تَكْتُبِينَ","تَكْتُبُ","يَكْتُبُ","تَكْتُبُونَ"],a:0}]},
past:{lv:"i",t:"The past tense",
 body:["Past-tense verbs add endings to the root. The basic form is “he did”: كَتَبَ (he wrote).","ـتُ I · ـتَ you (m) · ـتِ you (f) · ـَتْ she · ـنَا we · ـُوا they.","In a sentence the verb often comes first: ذَهَبَ أَخِي = “my brother went”."],
 ex:[["أَنَا كَتَبْتُ","I wrote"],["أَنْتَ كَتَبْتَ","you (m) wrote"],["أَنْتِ كَتَبْتِ","you (f) wrote"],["هُوَ كَتَبَ","he wrote"],["هِيَ كَتَبَتْ","she wrote"],["نَحْنُ كَتَبْنَا","we wrote"],["أَنْتُمْ كَتَبْتُمْ","you (pl.) wrote"],["هُمْ كَتَبُوا","they wrote"]],table:1,
 q:[{q:"“I went”:",o:["ذَهَبْتُ","ذَهَبَ","ذَهَبَتْ","ذَهَبْنَا"],a:0,why:"ـتُ is the “I” ending."},
    {q:"“She ate”:",o:["أَكَلَتْ","أَكَلْتُ","أَكَلَ","أَكَلُوا"],a:0,why:"ـَتْ is the “she” ending."},
    {q:"“We studied”:",o:["دَرَسْنَا","دَرَسُوا","دَرَسْتُ","نَدْرُسُ"],a:0}]},
future:{lv:"i",t:"The future",
 body:["Put سَـ (sa-) or سَوْفَ (sawfa) before a present-tense verb: سَأَذْهَبُ = I will go.","سَـ is joined to the verb; سَوْفَ is a separate word.","“Will not” uses لَنْ + the subjunctive: لَنْ أَذْهَبَ (I will not go)."],
 ex:[["سَأُسَافِرُ غَدًا.","I will travel tomorrow."],["سَوْفَ نَزُورُ جَدِّي.","We will visit my grandfather."],["لَنْ أَتَأَخَّرَ.","I won’t be late."]],
 q:[{q:"“I will study”:",o:["سَأَدْرُسُ","دَرَسْتُ","أَدْرُسُ","سَدَرَسْتُ"],a:0},
    {q:"“He will travel”:",o:["سَيُسَافِرُ","سَافَرَ","يُسَافِرُ","سَأُسَافِرُ"],a:0}]},
objpron:{lv:"i",t:"Object pronouns",
 body:["Object pronouns are endings joined to the verb: ـنِي me · ـكَ you (m) · ـكِ you (f) · ـهُ him, it · ـهَا her, it · ـنَا us · ـهُمْ them.","رَأَيْتُ (I saw) + ـهُ = رَأَيْتُهُ (I saw him)."],
 ex:[["رَأَيْتُهُ أَمْسِ.","I saw him yesterday."],["هَلْ تَعْرِفُهَا؟","Do you know her?"],["سَاعِدْنِي، مِنْ فَضْلِكَ.","Help me, please."]],
 q:[{q:"“I saw her”:",o:["رَأَيْتُهَا","رَأَيْتُهُ","رَأَتْنِي","رَأَيْتُكِ"],a:0},
    {q:"“Do you know me?”:",o:["هَلْ تَعْرِفُنِي؟","هَلْ أَعْرِفُكَ؟","هَلْ تَعْرِفُهُ؟","هَلْ يَعْرِفُنَا؟"],a:0}]},
idafa:{lv:"i",t:"Iḍāfa: “the X of Y”",
 body:["Put two nouns side by side to say “the X of Y”: بَابُ الْبَيْتِ = the door of the house.","The first noun never takes الْ or tanwīn. The second noun is genitive (ـِ) and is usually definite.","If the first noun ends in ة, say it as t: سَيَّارَةُ أَبِي (sayyāratu abī) = my father’s car."],
 ex:[["بَابُ الْبَيْتِ","the door of the house"],["كِتَابُ الطَّالِبِ","the student’s book"],["مَدِينَةُ الرِّيَاضِ","the city of Riyadh"]],
 q:[{q:"“The teacher’s car”:",o:["سَيَّارَةُ الْأُسْتَاذِ","السَّيَّارَةُ الْأُسْتَاذِ","سَيَّارَةٌ الْأُسْتَاذُ","الْأُسْتَاذُ السَّيَّارَةِ"],a:0,why:"The first noun has no الْ; the second is genitive."},
    {q:"Which is a correct iḍāfa?",o:["قَلَمُ الطَّالِبِ","الْقَلَمُ الطَّالِبِ","قَلَمٌ الطَّالِبِ","الْقَلَمُ الطَّالِبُ"],a:0}]},
agreement:{lv:"i",t:"Adjective agreement",
 body:["An adjective copies its noun in gender, number, case and definiteness: الْبَيْتُ الْكَبِيرُ = the big house; بَيْتٌ كَبِيرٌ = a big house.","Plurals of things (not people) take a feminine singular adjective: سَيَّارَاتٌ جَدِيدَةٌ = new cars.","Plurals of people take a plural adjective: طُلَّابٌ مُجْتَهِدُونَ = hard-working students."],
 ex:[["الْمَدِينَةُ الْجَمِيلَةُ","the beautiful city"],["كُتُبٌ قَدِيمَةٌ","old books"],["مُهَنْدِسُونَ سُعُودِيُّونَ","Saudi engineers"]],
 q:[{q:"“The new car”:",o:["السَّيَّارَةُ الْجَدِيدَةُ","السَّيَّارَةُ جَدِيدَةٌ","سَيَّارَةٌ الْجَدِيدَةُ","السَّيَّارَةُ الْجَدِيدُ"],a:0,why:"Both words are definite and feminine."},
    {q:"“New books”:",o:["كُتُبٌ جَدِيدَةٌ","كُتُبٌ جَدِيدُونَ","الْكُتُبُ جَدِيدَةٌ","كُتُبٌ الْجَدِيدَةُ"],a:0,why:"Plurals of things take a feminine singular adjective."}]},
dual:{lv:"i",t:"The dual: two of something",
 body:["Arabic has a special form for exactly two. Add ـَانِ (subject) or ـَيْنِ (object, or after a preposition): كِتَابَانِ / كِتَابَيْنِ = two books.","Words ending in ة change it to ت: سَيَّارَة → سَيَّارَتَانِ.","Adjectives agree: الْوَلَدَانِ صَغِيرَانِ = the two boys are small."],
 ex:[["عِنْدِي أَخَوَانِ.","I have two brothers."],["رَأَيْتُ سَيَّارَتَيْنِ.","I saw two cars."],["الْوَلَدَانِ صَغِيرَانِ.","The two boys are small."]],
 q:[{q:"“Two students” (as the subject):",o:["طَالِبَانِ","طُلَّابٌ","طَالِبَتَيْنِ","طَالِبُونَ"],a:0},
    {q:"“I bought two shirts”: اِشْتَرَيْتُ ___",o:["قَمِيصَيْنِ","قَمِيصَانِ","قُمْصَانًا","قَمِيصًا"],a:0,why:"As the object, the dual takes ـَيْنِ."}]},
plurals:{lv:"i",t:"Plurals",
 body:["Sound masculine plural (people): add ـُونَ / ـِينَ: مُهَنْدِسٌ → مُهَنْدِسُونَ.","Sound feminine plural: replace ة with ـَاتٌ: سَيَّارَة → سَيَّارَاتٌ.","Broken plurals change the inside of the word and must be learned: كِتَابٌ → كُتُبٌ, بَيْتٌ → بُيُوتٌ, وَلَدٌ → أَوْلَادٌ, رَجُلٌ → رِجَالٌ."],
 ex:[["كُتُبٌ","books"],["بُيُوتٌ","houses"],["مُهَنْدِسُونَ","engineers (m)"],["طَالِبَاتٌ","students (f)"]],
 q:[{q:"The plural of وَلَدٌ is:",o:["أَوْلَادٌ","وَلَدُونَ","وَلَدَاتٌ","وَلَدَانِ"],a:0},
    {q:"The plural of سَيَّارَةٌ is:",o:["سَيَّارَاتٌ","سَيَّارُونَ","سَيَّارَتَانِ","سَيَّارٌ"],a:0},
    {q:"The plural of كِتَابٌ is:",o:["كُتُبٌ","كِتَابَانِ","كِتَابُونَ","كَاتِبَاتٌ"],a:0}]},
compar:{lv:"i",t:"Comparatives and superlatives",
 body:["The comparative uses the pattern أَفْعَلُ + مِنْ: كَبِير → أَكْبَرُ مِنْ (bigger than), صَغِير → أَصْغَرُ مِنْ (smaller than).","It doesn’t change for gender: هِيَ أَكْبَرُ مِنِّي (she is older than me).","For the superlative, put it before a noun: أَكْبَرُ مَدِينَةٍ (the biggest city)."],
 ex:[["الرِّيَاضُ أَكْبَرُ مِنْ جُدَّةَ.","Riyadh is bigger than Jeddah."],["أُخْتِي أَصْغَرُ مِنِّي.","My sister is younger than me."],["هَذَا أَجْمَلُ مَكَانٍ.","This is the most beautiful place."]],
 q:[{q:"“Bigger than”:",o:["أَكْبَرُ مِنْ","كَبِيرٌ مِنْ","الْكَبِيرُ مِنْ","كُبْرَى مِنْ"],a:0},
    {q:"“The most beautiful city”:",o:["أَجْمَلُ مَدِينَةٍ","مَدِينَةٌ أَجْمَلُ","الْمَدِينَةُ جَمِيلَةٌ","جَمِيلُ مَدِينَةٍ"],a:0}]},
cases:{lv:"a",t:"Case endings (iʿrāb)",
 body:["Nouns have three cases, shown by the last vowel: nominative ـُ (the subject), accusative ـَ (the object), genitive ـِ (after prepositions and as the second word of an iḍāfa).","Indefinite nouns double the vowel (tanwīn): ـٌ ـً ـٍ.","Some nouns — many names, and patterns like أَفْعَلُ — never take tanwīn and use ـَ instead of ـِ in the genitive: مِنْ مَكَّةَ.","Everyday speech often drops the endings, but they matter in the Qur’an, formal speech and careful reading."],
 ex:[["جَاءَ الطَّالِبُ.","The student came. (nominative)"],["رَأَيْتُ الطَّالِبَ.","I saw the student. (accusative)"],["سَلَّمْتُ عَلَى الطَّالِبِ.","I greeted the student. (genitive)"]],
 q:[{q:"“I read the book”: قَرَأْتُ ___",o:["الْكِتَابَ","الْكِتَابُ","الْكِتَابِ","كِتَابٌ"],a:0,why:"The object is accusative (ـَ)."},
    {q:"“In the city”: فِي ___",o:["الْمَدِينَةِ","الْمَدِينَةُ","الْمَدِينَةَ","مَدِينَةٌ"],a:0,why:"After a preposition: genitive (ـِ)."}]},
subj:{lv:"a",t:"The subjunctive (manṣūb)",
 body:["After أَنْ (to), لَنْ (will not), لِـ or كَيْ (in order to) and حَتَّى (so that), the present verb ends in ـَ instead of ـُ: يَذْهَبُ → أَنْ يَذْهَبَ.","The endings ـُونَ and ـِينَ lose their ن: يَكْتُبُونَ → لَنْ يَكْتُبُوا."],
 ex:[["أُرِيدُ أَنْ أَتَعَلَّمَ.","I want to learn."],["لَنْ أَنْسَاكَ.","I will never forget you."],["جِئْتُ لِأَدْرُسَ.","I came to study."]],
 q:[{q:"“I want to go”: أُرِيدُ أَنْ ___",o:["أَذْهَبَ","أَذْهَبُ","أَذْهَبْ","ذَهَبْتُ"],a:0},
    {q:"“He will not go”: لَنْ ___",o:["يَذْهَبَ","يَذْهَبُ","يَذْهَبْ","ذَهَبَ"],a:0}]},
jussive:{lv:"a",t:"The jussive (majzūm)",
 body:["After لَمْ (“did not”), the present verb ends in sukūn: لَمْ يَذْهَبْ = he did not go. It looks present but means past.","لَا meaning “don’t!” also takes the jussive: لَا تَذْهَبْ = don’t go.","The endings ـُونَ and ـِينَ lose their ن: لَمْ يَكْتُبُوا = they didn’t write."],
 ex:[["لَمْ أَفْهَمْ.","I didn’t understand."],["لَا تَتَأَخَّرْ.","Don’t be late."],["لَمْ يَأْكُلُوا.","They didn’t eat."]],
 q:[{q:"“He did not write”: لَمْ ___",o:["يَكْتُبْ","يَكْتُبُ","يَكْتُبَ","كَتَبَ"],a:0},
    {q:"“Don’t worry!” (to a man):",o:["لَا تَقْلَقْ","لَا تَقْلَقُ","لَمْ تَقْلَقْ","لَنْ تَقْلَقَ"],a:0}]},
weak:{lv:"a",t:"Weak verbs",
 body:["Verbs with و or ي in the root change shape. Hollow verbs (و/ي in the middle): قَالَ (he said) → قُلْتُ (I said) → يَقُولُ (he says).","Defective verbs (و/ي at the end): مَشَى (he walked) → مَشَيْتُ (I walked) → يَمْشِي (he walks).","Assimilated verbs (و at the start): وَصَلَ (he arrived) → يَصِلُ (he arrives) — the و drops in the present."],
 ex:[["قُلْتُ لَهُ.","I said to him."],["يَمْشِي إِلَى الْعَمَلِ.","He walks to work."],["وَصَلْتُ أَمْسِ.","I arrived yesterday."]],
 q:[{q:"“I said”:",o:["قُلْتُ","قَالْتُ","قَوَلْتُ","يَقُولُ"],a:0},
    {q:"“He arrives”:",o:["يَصِلُ","يَوْصِلُ","وَصَلَ","وَصْلٌ"],a:0,why:"In assimilated verbs the first و drops in the present."}]},
forms:{lv:"a",t:"Derived verb forms",
 body:["From one root Arabic builds up to ten verb patterns, each adding a shade of meaning. With ع ل م (knowledge): I عَلِمَ to know · II عَلَّمَ to teach · V تَعَلَّمَ to learn · X اِسْتَعْلَمَ to inquire.","Form II is often causative, Form V reflexive, and Form X means “to seek or ask for”: غَفَرَ (forgive) → اِسْتَغْفَرَ (ask forgiveness)."],
 ex:[["عَلَّمَنِي أَبِي.","My father taught me."],["تَعَلَّمْتُ الْعَرَبِيَّةَ.","I learned Arabic."],["أَسْتَغْفِرُ اللَّهَ.","I seek God’s forgiveness."]],
 q:[{q:"اِسْتَغْفَرَ (Form X) means:",o:["he asked for forgiveness","he forgave","he was forgiven","forgiveness"],a:0},
    {q:"Which form means “to teach”?",o:["عَلَّمَ","عَلِمَ","تَعَلَّمَ","اِسْتَعْلَمَ"],a:0}]},
passive:{lv:"a",t:"The passive",
 body:["In the past passive the first vowel becomes ـُ and the vowel before the last letter becomes ـِ: كَتَبَ (he wrote) → كُتِبَ (it was written).","In the present passive: يَكْتُبُ → يُكْتَبُ (it is written).","The doer is usually not mentioned."],
 ex:[["كُتِبَ الدَّرْسُ عَلَى السَّبُّورَةِ.","The lesson was written on the board."],["فُتِحَ الْبَابُ.","The door was opened."],["تُقْرَأُ الْجَرِيدَةُ كُلَّ صَبَاحٍ.","The newspaper is read every morning."]],
 q:[{q:"“It was written”:",o:["كُتِبَ","كَتَبَ","يَكْتُبُ","كَاتِبٌ"],a:0},
    {q:"“The door was opened”: ___ الْبَابُ.",o:["فُتِحَ","فَتَحَ","يَفْتَحُ","مَفْتُوحٌ"],a:0}]},
relative:{lv:"a",t:"Relative clauses",
 body:["Use الَّذِي (m) and الَّتِي (f) after a definite noun: الرَّجُلُ الَّذِي يَعْمَلُ هُنَا = the man who works here.","For groups of people: الَّذِينَ (m) and اللَّاتِي (f).","After an indefinite noun no relative word is used: رَجُلٌ يَعْمَلُ هُنَا = a man who works here."],
 ex:[["الْبِنْتُ الَّتِي تَدْرُسُ هُنَا","the girl who studies here"],["الْكِتَابُ الَّذِي قَرَأْتُهُ","the book that I read"],["الطُّلَّابُ الَّذِينَ نَجَحُوا","the students who passed"]],
 q:[{q:"الْبِنْتُ ___ تَدْرُسُ هُنَا",o:["الَّتِي","الَّذِي","الَّذِينَ","مَنْ"],a:0},
    {q:"“A man who works here”:",o:["رَجُلٌ يَعْمَلُ هُنَا","رَجُلٌ الَّذِي يَعْمَلُ هُنَا","رَجُلٌ الَّتِي يَعْمَلُ هُنَا","رَجُلٌ الَّذِينَ يَعْمَلُ هُنَا"],a:0,why:"After an indefinite noun no relative pronoun is used."}]},
cond:{lv:"a",t:"Conditional sentences",
 body:["إِذَا (when, if) is usually followed by the past tense: إِذَا جَاءَ فَقُلْ لَهُ = if he comes, tell him.","إِنْ (if) takes the jussive in both parts: إِنْ تَدْرُسْ تَنْجَحْ = if you study, you will succeed.","لَوْ (if — unreal) is followed by the past, with لَـ in the answer: لَوْ دَرَسْتَ لَنَجَحْتَ = if you had studied, you would have succeeded."],
 ex:[["إِذَا تَأَخَّرْتُ فَاتَّصِلْ بِي.","If I’m late, call me."],["إِنْ تَجْتَهِدْ تَنْجَحْ.","If you work hard, you will succeed."],["لَوْ كَانَ عِنْدِي وَقْتٌ لَسَافَرْتُ.","If I had time, I would travel."]],
 q:[{q:"إِنْ تَدْرُسْ ___",o:["تَنْجَحْ","تَنْجَحُ","نَجَحَ","تَنْجَحَ"],a:0,why:"After إِنْ both verbs take the jussive."},
    {q:"Which word introduces an unreal (“if only”) condition?",o:["لَوْ","إِذَا","إِنْ","مَتَى"],a:0}]},
kana:{lv:"a",t:"Kāna and its sisters",
 body:["كَانَ (was) makes the predicate accusative: كَانَ الْجَوُّ جَمِيلًا = the weather was beautiful.","Its “sisters” work the same way: صَارَ and أَصْبَحَ (became), لَيْسَ (is not), مَا زَالَ (is still).","In the present, كَانَ becomes يَكُونُ: سَيَكُونُ الدَّرْسُ سَهْلًا = the lesson will be easy."],
 ex:[["كَانَ الْجَوُّ جَمِيلًا.","The weather was beautiful."],["صَارَ الْمَاءُ بَارِدًا.","The water became cold."],["مَا زَالَ أَخِي طَالِبًا.","My brother is still a student."]],
 q:[{q:"كَانَ الطَّعَامُ ___",o:["لَذِيذًا","لَذِيذٌ","لَذِيذٍ","اللَّذِيذُ"],a:0,why:"The predicate of كَانَ is accusative."},
    {q:"“The student became a teacher”:",o:["صَارَ الطَّالِبُ مُعَلِّمًا.","صَارَ الطَّالِبَ مُعَلِّمٌ.","صَارَ الطَّالِبُ مُعَلِّمٌ.","صَارَ طَالِبًا الْمُعَلِّمُ."],a:0}]},
inna:{lv:"a",t:"Inna and its sisters",
 body:["إِنَّ (indeed) makes the subject accusative, while the predicate stays nominative: إِنَّ الطَّالِبَ مُجْتَهِدٌ.","Its “sisters” do the same: أَنَّ (that), لَكِنَّ (but), كَأَنَّ (as if), لَعَلَّ (perhaps), لَيْتَ (if only).","A pronoun attaches to them: إِنَّهُ (indeed he), لَكِنَّهَا (but she)."],
 ex:[["إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ.","Indeed, Allah is Forgiving, Merciful."],["أَعْرِفُ أَنَّ الدَّرْسَ صَعْبٌ.","I know that the lesson is difficult."],["الْجَوُّ حَارٌّ لَكِنَّ الْبَيْتَ بَارِدٌ.","The weather is hot but the house is cool."]],
 q:[{q:"إِنَّ ___ مُجْتَهِدٌ",o:["الطَّالِبَ","الطَّالِبُ","الطَّالِبِ","طَالِبٌ"],a:0,why:"The subject after إِنَّ is accusative."},
    {q:"“I think that the shop is closed”: أَظُنُّ أَنَّ ___ مُغْلَقٌ",o:["الْمَحَلَّ","الْمَحَلُّ","الْمَحَلِّ","مَحَلٌّ"],a:0}]}
};
const GRAM_ORDER = ["nominal","pronouns","gender","definite","demonstratives","adjectives","possessives","prepositions","negation","questions","present","past","future","objpron","idafa","agreement","dual","plurals","compar","cases","subj","jussive","weak","forms","passive","relative","cond","kana","inna"];

/* ---------- Courses ---------- */
const COURSES = [
{id:"fusha",name:"Modern Standard Arabic",short:"Fusha",ar:"الْفُصْحَى",tag:"Main course",
 desc:"The Arabic of books, news, the khutbah and formal speech — understood everywhere.",
 levels:[
 {n:1,units:[
  {t:"The Arabic script",l:[
   {id:"f1-1-1",kind:"script",t:"Alif to thāʾ, and short vowels",letters:"ابتث",harakat:1},
   {id:"f1-1-2",kind:"script",t:"Jīm to dhāl",letters:"جحخدذ"},
   {id:"f1-1-3",kind:"script",t:"Rāʾ to ḍād",letters:"رزسشصض"},
   {id:"f1-1-4",kind:"script",t:"Ṭāʾ to qāf",letters:"طظعغفق"},
   {id:"f1-1-5",kind:"script",t:"Kāf to yāʾ",letters:"كلمنهوي"},
   {id:"f1-1-6",kind:"signs",t:"Long vowels and signs"}
  ]},
  {t:"Greetings",l:[
   {id:"f1-2-1",t:"Hello and goodbye",k:"greetings",w:"marhaban ahlan salam wasalam masalama sabah sabahnur masa",
    s:[["مَرْحَبًا، أَنَا خَالِدٌ.","Hello, I’m Khalid."],["السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ.","Peace be upon you, Ahmad."],["صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ.","Good morning, teacher."],["شُكْرًا، مَعَ السَّلَامَةِ.","Thanks, goodbye."]],
    n:{t:"Greetings come in pairs",body:["Many Arabic greetings have a set reply. Answer السَّلَامُ عَلَيْكُمْ with وَعَلَيْكُمُ السَّلَامُ, and صَبَاحُ الْخَيْرِ (“morning of goodness”) with صَبَاحُ النُّورِ (“morning of light”).","مَرْحَبًا and أَهْلًا both mean “hello”; either can answer the other."],
     ex:[["— السَّلَامُ عَلَيْكُمْ. — وَعَلَيْكُمُ السَّلَامُ.","— Peace be upon you. — And upon you be peace."],["— صَبَاحُ الْخَيْرِ. — صَبَاحُ النُّورِ.","— Good morning. — Good morning to you."]],
     q:[{q:"What is the reply to صَبَاحُ الْخَيْرِ?",o:["صَبَاحُ النُّورِ","مَسَاءُ الْخَيْرِ","مَعَ السَّلَامَةِ","شُكْرًا"],a:0,why:"صَبَاحُ النُّورِ (“morning of light”) answers صَبَاحُ الْخَيْرِ."},
        {q:"Someone says السَّلَامُ عَلَيْكُمْ. You reply:",o:["وَعَلَيْكُمُ السَّلَامُ","صَبَاحُ النُّورِ","عَفْوًا","مَعَ السَّلَامَةِ"],a:0}]},
    r:{ar:"— السَّلَامُ عَلَيْكُمْ. — وَعَلَيْكُمُ السَّلَامُ. — صَبَاحُ الْخَيْرِ يَا سَارَةُ. — صَبَاحُ النُّورِ يَا أَحْمَدُ.",en:"— Peace be upon you. — And upon you be peace. — Good morning, Sara. — Good morning to you, Ahmad.",q:[["Sara and Ahmad greet each other in the morning.",true],["Ahmad says goodbye.",false]]}},
   {id:"f1-2-2",t:"How are you?",k:"greetings",w:"kayfa kayfaki bikhayr hamd shukran afwan waanta waanti",
    s:[["كَيْفَ حَالُكَ؟","How are you? (to a man)"],["أَنَا بِخَيْرٍ، الْحَمْدُ لِلَّهِ.","I’m fine, praise be to God."],["بِخَيْرٍ، شُكْرًا. وَأَنْتَ؟","Fine, thanks. And you?"]],
    n:{t:"Talking to a man or a woman",body:["Arabic changes “you” depending on who you talk to. To a man: حَالُكَ (ḥāluka), أَنْتَ (anta). To a woman: حَالُكِ (ḥāluki), أَنْتِ (anti).","The ending ـكَ (-ka) means “your” for a man, ـكِ (-ki) for a woman."],
     ex:[["كَيْفَ حَالُكَ يَا عُمَرُ؟","How are you, Omar?"],["كَيْفَ حَالُكِ يَا فَاطِمَةُ؟","How are you, Fatima?"]],
     q:[{q:"Ask Maryam (a woman) how she is:",o:["كَيْفَ حَالُكِ؟","كَيْفَ حَالُكَ؟","كَيْفَ حَالُهُ؟","وَأَنْتَ؟"],a:0,why:"ـكِ (-ki) is used for a woman."},
        {q:"“And you?” to a man:",o:["وَأَنْتَ؟","وَأَنْتِ؟","وَأَنَا؟","وَهُوَ؟"],a:0,why:"أَنْتَ (anta) is “you” for a man."}]},
    r:{ar:"— مَرْحَبًا يَا عَلِيُّ، كَيْفَ حَالُكَ؟ — بِخَيْرٍ، الْحَمْدُ لِلَّهِ. وَأَنْتِ؟ — أَنَا بِخَيْرٍ، شُكْرًا.",en:"— Hello Ali, how are you? — Fine, praise be to God. And you? — I’m fine, thanks.",q:[["Ali is fine.",true],["Ali is talking to a man.",false]]}},
   {id:"f1-2-3",t:"Introducing yourself",k:"intro",w:"ana ismi maismuk tasharrafna ahlanwasahlan naam la talib taliba",g:"nominal",
    s:[["اِسْمِي خَالِدٌ.","My name is Khalid."],["مَا اسْمُكَ؟","What’s your name?"],["أَنَا طَالِبٌ.","I am a student."],["نَعَمْ، أَنَا طَالِبَةٌ.","Yes, I am a student. (f)"]],
    r:{ar:"اِسْمِي سَارَةُ. أَنَا طَالِبَةٌ. — مَا اسْمُكَ؟ — اِسْمِي يُوسُفُ. أَنَا طَالِبٌ أَيْضًا. — تَشَرَّفْنَا!",en:"My name is Sara. I am a student. — What’s your name? — My name is Yusuf. I’m a student too. — Nice to meet you!",q:[["Sara is a student.",true],["Yusuf is a teacher.",false]]}},
   {id:"f1-2-4",t:"Where are you from?",k:"countries",w:"minayna anamin saudia misr britanya amrika arabi lugha",
    s:[["مِنْ أَيْنَ أَنْتَ؟","Where are you from?"],["أَنَا مِنَ السُّعُودِيَّةِ.","I’m from Saudi Arabia."],["هُوَ مِنْ مِصْرَ.","He is from Egypt."],["أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.","I study the Arabic language."]],
    n:{t:"مِنْ, مِنَ and nationalities",body:["مِنْ means “from”. Before a word starting with الْ it becomes مِنَ: مِنَ السُّعُودِيَّةِ.","Nationalities end in ـِيّ for a man and ـِيَّة for a woman: سُعُودِيٌّ / سُعُودِيَّةٌ, مِصْرِيٌّ / مِصْرِيَّةٌ."],
     ex:[["أَنَا سُعُودِيٌّ.","I am Saudi. (m)"],["هِيَ مِصْرِيَّةٌ.","She is Egyptian."],["أَنَا مِنَ الرِّيَاضِ.","I am from Riyadh."]],
     q:[{q:"“She is Egyptian”:",o:["هِيَ مِصْرِيَّةٌ.","هِيَ مِصْرِيٌّ.","هُوَ مِصْرِيَّةٌ.","هِيَ مِصْرُ."],a:0,why:"A woman takes the ending ـِيَّة."},
        {q:"Complete “I am from Saudi Arabia”: أَنَا ___ السُّعُودِيَّةِ.",o:["مِنَ","مِنْ","مِنِ","مَنْ"],a:0,why:"مِنْ becomes مِنَ before الْ."}]},
    r:{ar:"اِسْمِي عُمَرُ. أَنَا مِنَ السُّعُودِيَّةِ، مِنَ الرِّيَاضِ. صَدِيقِي مُحَمَّدٌ مِنْ مِصْرَ. نَحْنُ طُلَّابٌ فِي الْجَامِعَةِ.",en:"My name is Omar. I’m from Saudi Arabia, from Riyadh. My friend Muhammad is from Egypt. We are students at the university.",q:[["Omar is from Riyadh.",true],["Muhammad is from Saudi Arabia.",false]]}}
  ]},
  {t:"People",l:[
   {id:"f1-3-1",t:"I, you, he, she",k:"pronouns",w:"ana anta anti huwa hiya nahnu antum hum",g:"pronouns",
    s:[["هُوَ أُسْتَاذٌ.","He is a teacher."],["هِيَ مُهَنْدِسَةٌ.","She is an engineer."],["نَحْنُ مِنَ الرِّيَاضِ.","We are from Riyadh."],["أَنْتُمْ طُلَّابٌ.","You (pl.) are students."]],
    r:{ar:"هَذَا أَحْمَدُ. هُوَ أُسْتَاذٌ. وَهَذِهِ مَرْيَمُ. هِيَ مُهَنْدِسَةٌ. نَحْنُ أَصْدِقَاءُ.",en:"This is Ahmad. He is a teacher. And this is Maryam. She is an engineer. We are friends.",q:[["Maryam is an engineer.",true],["Ahmad is a student.",false]]}},
   {id:"f1-3-2",t:"Family",k:"family",w:"ab umm akh ukht ibn bint aila indi",
    s:[["هَذَا أَبِي.","This is my father."],["أُمِّي طَبِيبَةٌ.","My mother is a doctor."],["عِنْدِي أَخٌ وَأُخْتٌ.","I have a brother and a sister."],["عَائِلَتِي كَبِيرَةٌ.","My family is big."]],
    n:{t:"“My” is an ending",body:["Add ـِي (-ī) to a noun to say “my”: أُمّ → أُمِّي (my mother), بَيْت → بَيْتِي (my house).","Words ending in ة change it to ت before an ending: عَائِلَة → عَائِلَتِي (my family).","أَب and أَخ add a long vowel: أَبِي (my father), أَخِي (my brother)."],
     ex:[["أُمِّي","my mother"],["عَائِلَتِي","my family"],["أَخِي","my brother"]],
     q:[{q:"“My sister”:",o:["أُخْتِي","أُخْتٌ","أُخْتُكَ","الْأُخْتُ"],a:0},
        {q:"“My family”:",o:["عَائِلَتِي","عَائِلَةِي","عَائِلِي","عَائِلَتُكَ"],a:0,why:"ة becomes ت before ـِي."}]},
    r:{ar:"عَائِلَتِي كَبِيرَةٌ. أَبِي مُهَنْدِسٌ، وَأُمِّي طَبِيبَةٌ. عِنْدِي أَخٌ وَاحِدٌ وَأُخْتَانِ. جَدِّي يَسْكُنُ مَعَنَا.",en:"My family is big. My father is an engineer, and my mother is a doctor. I have one brother and two sisters. My grandfather lives with us.",q:[["The speaker has two sisters.",true],["The grandfather lives in another city.",false]]}},
   {id:"f1-3-3",t:"This is…",k:"demonstratives",w:"hadha hadhihi kitab qalam bayt sayyara bab madrasa",g:"gender",
    s:[["هَذَا كِتَابٌ.","This is a book."],["هَذِهِ سَيَّارَةٌ.","This is a car."],["هَذَا بَيْتٌ كَبِيرٌ.","This is a big house."],["هَذِهِ مَدْرَسَةٌ.","This is a school."]],
    r:{ar:"هَذَا بَيْتِي. هَذَا بَابُ الْبَيْتِ. وَهَذِهِ سَيَّارَةُ أَبِي. هِيَ سَيَّارَةٌ جَدِيدَةٌ.",en:"This is my house. This is the door of the house. And this is my father’s car. It is a new car.",q:[["The car belongs to the speaker’s father.",true],["The car is old.",false]]}},
   {id:"f1-3-4",t:"Numbers 1–10",k:"numbers",w:"wahid ithnan thalatha arbaa khamsa sitta sabaa thamaniya tisaa ashara",
    s:[["وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ.","One, two, three."],["عِنْدِي ثَلَاثَةُ إِخْوَةٍ.","I have three brothers."],["فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.","There are seven days in a week."],["عِنْدِي خَمْسَةُ كُتُبٍ.","I have five books."]],
    n:{t:"Counting things",body:["After the numbers 3–10 the noun is plural and genitive: خَمْسَةُ كُتُبٍ (five books).","With a masculine noun such as كِتَاب, the numbers 3–10 take ة: ثَلَاثَةُ, خَمْسَةُ. This “reverse agreement” is advanced — for now learn the phrases as they are."],
     ex:[["ثَلَاثَةُ إِخْوَةٍ","three brothers"],["خَمْسَةُ كُتُبٍ","five books"],["سَبْعَةُ أَيَّامٍ","seven days"]],
     q:[{q:"Which number is سِتَّةٌ?",o:["6","7","3","9"],a:0},
        {q:"“Ten” is:",o:["عَشَرَةٌ","ثَمَانِيَةٌ","تِسْعَةٌ","اِثْنَانِ"],a:0}]},
    r:{ar:"عِنْدِي ثَلَاثَةُ إِخْوَةٍ وَأُخْتٌ وَاحِدَةٌ. فِي بَيْتِنَا سَبْعَةُ أَشْخَاصٍ.",en:"I have three brothers and one sister. There are seven people in our house.",q:[["The speaker has three brothers.",true],["There are five people in the house.",false]]}}
  ]},
  {t:"Daily basics",l:[
   {id:"f1-4-1",t:"Food and drink",k:"food",w:"maa khubz qahwa shay tamr urid minfadlik dajaj aruzz",
    s:[["أُرِيدُ قَهْوَةً، مِنْ فَضْلِكَ.","I’d like a coffee, please."],["أُرِيدُ مَاءً.","I want water."],["التَّمْرُ لَذِيذٌ.","The dates are delicious."],["أُرِيدُ دَجَاجًا وَأَرُزًّا.","I want chicken and rice."]],
    n:{t:"The -an ending after أُرِيدُ",body:["After a verb like أُرِيدُ (“I want”), the thing you want takes the ending ـًا (-an): مَاء → مَاءً, دَجَاج → دَجَاجًا.","Words ending in ة take ـَةً instead: قَهْوَة → قَهْوَةً. This is the accusative case — you’ll meet it properly later."],
     ex:[["أُرِيدُ شَايًا.","I want tea."],["أُرِيدُ قَهْوَةً.","I want coffee."]],
     q:[{q:"“I want water”:",o:["أُرِيدُ مَاءً.","أُرِيدُ مَاءٌ.","أَنَا مَاءٌ.","مَاءٌ أُرِيدُ."],a:0,why:"The thing you want takes ـً (accusative)."}]},
    r:{ar:"— مَاذَا تُرِيدُ؟ — أُرِيدُ قَهْوَةً وَتَمْرًا، مِنْ فَضْلِكَ. — وَأَنْتِ؟ — أُرِيدُ شَايًا وَخُبْزًا.",en:"— What would you like? — I’d like coffee and dates, please. — And you? — I’d like tea and bread.",q:[["The man wants coffee.",true],["The woman wants water.",false]]}},
   {id:"f1-4-2",t:"Places",k:"places",w:"masjid suq matam jamia madina ayna huna hunaka mustashfa",
    s:[["أَيْنَ الْمَسْجِدُ؟","Where is the mosque?"],["الْمَطْعَمُ هُنَا.","The restaurant is here."],["السُّوقُ هُنَاكَ.","The market is over there."],["الرِّيَاضُ مَدِينَةٌ كَبِيرَةٌ.","Riyadh is a big city."]],
    n:{t:"Asking where",body:["Put أَيْنَ before a place to ask where it is: أَيْنَ السُّوقُ؟","Answer with هُنَا (here) or هُنَاكَ (there)."],
     ex:[["أَيْنَ الْجَامِعَةُ؟","Where is the university?"],["الْجَامِعَةُ هُنَاكَ.","The university is over there."]],
     q:[{q:"“Where is the hospital?”",o:["أَيْنَ الْمُسْتَشْفَى؟","مَا الْمُسْتَشْفَى؟","مَنِ الْمُسْتَشْفَى؟","مَتَى الْمُسْتَشْفَى؟"],a:0}]},
    r:{ar:"— عُذْرًا، أَيْنَ الْمَسْجِدُ؟ — الْمَسْجِدُ هُنَاكَ، قَرِيبٌ مِنَ السُّوقِ. — شُكْرًا! — عَفْوًا.",en:"— Excuse me, where is the mosque? — The mosque is over there, near the market. — Thanks! — You’re welcome.",q:[["The mosque is near the market.",true],["The mosque is far away.",false]]}},
   {id:"f1-4-3",t:"Describing things",k:"adjectives",w:"kabir saghir jamil jadid qadim qarib baid ladhidh",g:"adjectives",
    s:[["هَذَا بَيْتٌ كَبِيرٌ.","This is a big house."],["هَذِهِ سَيَّارَةٌ صَغِيرَةٌ.","This is a small car."],["الْمَدِينَةُ جَمِيلَةٌ.","The city is beautiful."],["الطَّعَامُ لَذِيذٌ.","The food is delicious."]],
    r:{ar:"أَسْكُنُ فِي بَيْتٍ قَدِيمٍ فِي مَدِينَةٍ جَمِيلَةٍ. الْبَيْتُ صَغِيرٌ، وَلَكِنَّهُ قَرِيبٌ مِنَ الْمَسْجِدِ.",en:"I live in an old house in a beautiful city. The house is small, but it is close to the mosque.",q:[["The house is big.",false],["The house is close to the mosque.",true]]}},
   {id:"f1-4-4",t:"Question words",k:"questions",w:"ma madha man mata limadha hal kam kayfaq",g:"questions",
    s:[["مَا هَذَا؟","What is this?"],["مَنْ هَذَا؟","Who is this?"],["مَتَى الدَّرْسُ؟","When is the lesson?"],["لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟","Why do you study Arabic?"]],
    r:{ar:"— مَنْ هَذَا؟ — هَذَا أُسْتَاذِي. — مِنْ أَيْنَ هُوَ؟ — هُوَ مِنَ الْأُرْدُنِّ. — مَاذَا يُدَرِّسُ؟ — يُدَرِّسُ اللُّغَةَ الْعَرَبِيَّةَ.",en:"— Who is this? — This is my teacher. — Where is he from? — He is from Jordan. — What does he teach? — He teaches Arabic.",q:[["The teacher is from Jordan.",true],["The teacher teaches English.",false]]}}
  ]}
 ]},
 {n:2,units:[
  {t:"Building blocks",l:[
   {id:"f2-1-1",t:"“The”: sun and moon letters",k:"definite",w:"shams qamar rajul imraa walad nur dars",g:"definite",
    s:[["الشَّمْسُ حَارَّةٌ.","The sun is hot."],["الْقَمَرُ جَمِيلٌ.","The moon is beautiful."],["الرَّجُلُ فِي الْمَسْجِدِ.","The man is in the mosque."],["الْوَلَدُ صَغِيرٌ.","The boy is small."]],
    r:{ar:"فِي اللَّيْلِ الْقَمَرُ جَمِيلٌ، وَفِي النَّهَارِ الشَّمْسُ حَارَّةٌ. الرَّجُلُ وَالْوَلَدُ فِي الْحَدِيقَةِ.",en:"At night the moon is beautiful, and in the daytime the sun is hot. The man and the boy are in the garden.",q:[["The sun is hot in the daytime.",true],["The man is at home.",false]]}},
   {id:"f2-1-2",t:"My, your, his, her",k:"possessives",w:"ghurfa hatif sadiq sadiqa tabib maktab",g:"possessives",
    s:[["غُرْفَتِي صَغِيرَةٌ.","My room is small."],["أَيْنَ هَاتِفُكَ؟","Where is your phone?"],["صَدِيقُهُ طَبِيبٌ.","His friend is a doctor."],["صَدِيقَتُهَا مِنْ جُدَّةَ.","Her friend is from Jeddah."]],
    r:{ar:"هَذِهِ غُرْفَتِي. مَكْتَبِي هُنَا، وَهَاتِفِي عَلَى الْمَكْتَبِ. أَخِي يَسْكُنُ مَعِي، وَغُرْفَتُهُ كَبِيرَةٌ.",en:"This is my room. My desk is here, and my phone is on the desk. My brother lives with me, and his room is big.",q:[["The brother’s room is big.",true],["The phone is under the desk.",false]]}},
   {id:"f2-1-3",t:"In, on, under",k:"prepositions",w:"fi ala ila maap taht fawq haqiba tawila kursi",g:"prepositions",
    s:[["الْكِتَابُ عَلَى الطَّاوِلَةِ.","The book is on the table."],["الْقَلَمُ فِي الْحَقِيبَةِ.","The pen is in the bag."],["الْحَقِيبَةُ تَحْتَ الْكُرْسِيِّ.","The bag is under the chair."],["أَذْهَبُ إِلَى الْمَسْجِدِ مَعَ أَبِي.","I go to the mosque with my father."]],
    r:{ar:"أَيْنَ هَاتِفِي؟ لَيْسَ عَلَى الطَّاوِلَةِ، وَلَيْسَ فِي الْحَقِيبَةِ. آه! هُوَ تَحْتَ الْكُرْسِيِّ.",en:"Where is my phone? It isn’t on the table, and it isn’t in the bag. Ah! It’s under the chair.",q:[["The phone is under the chair.",true],["The phone is in the bag.",false]]}},
   {id:"f2-1-4",t:"Saying “not”",k:"negation",w:"laysa lastu laysat arifu afhamu udhran atakallamu",g:"negation",
    s:[["أَنَا لَسْتُ طَبِيبًا.","I am not a doctor."],["هِيَ لَيْسَتْ هُنَا.","She isn’t here."],["لَا أَعْرِفُ.","I don’t know."],["عُذْرًا، لَا أَفْهَمُ.","Sorry, I don’t understand."]],
    r:{ar:"— هَلْ أَنْتَ مِنْ مِصْرَ؟ — لَا، لَسْتُ مِنْ مِصْرَ. أَنَا مِنَ الْمَغْرِبِ. — هَلْ تَتَكَلَّمُ الْإِنْجِلِيزِيَّةَ؟ — لَا، لَا أَتَكَلَّمُ الْإِنْجِلِيزِيَّةَ.",en:"— Are you from Egypt? — No, I’m not from Egypt. I’m from Morocco. — Do you speak English? — No, I don’t speak English.",q:[["The speaker is from Morocco.",true],["The speaker speaks English.",false]]}}
  ]},
  {t:"Time",l:[
   {id:"f2-2-1",t:"Today, tomorrow, yesterday",k:"time",w:"alyawm ghadan ams alan sabahn masan saa mashghul",
    s:[["أَنَا مَشْغُولٌ الْيَوْمَ.","I’m busy today."],["غَدًا أَذْهَبُ إِلَى الْجَامِعَةِ.","Tomorrow I go to the university."],["كُنْتُ فِي الْبَيْتِ أَمْسِ.","I was at home yesterday."],["كَمِ السَّاعَةُ الْآنَ؟","What time is it now?"]],
    n:{t:"Time words",body:["الْيَوْمَ, غَدًا and أَمْسِ can go at the start or the end of a sentence.","To ask the time say كَمِ السَّاعَةُ؟ The answer uses ordinal numbers: السَّاعَةُ الثَّالِثَةُ (it’s three o’clock)."],
     ex:[["السَّاعَةُ الْوَاحِدَةُ.","It’s one o’clock."],["السَّاعَةُ الْخَامِسَةُ.","It’s five o’clock."]],
     q:[{q:"“Tomorrow” is:",o:["غَدًا","أَمْسِ","الْيَوْمَ","الْآنَ"],a:0},{q:"“Yesterday” is:",o:["أَمْسِ","غَدًا","الْآنَ","مَسَاءٌ"],a:0}]},
    r:{ar:"أَمْسِ كُنْتُ فِي الْعَمَلِ مِنَ الصَّبَاحِ إِلَى الْمَسَاءِ. الْيَوْمَ أَنَا فِي الْبَيْتِ، وَغَدًا أَذْهَبُ إِلَى السُّوقِ.",en:"Yesterday I was at work from morning to evening. Today I’m at home, and tomorrow I’m going to the market.",q:[["Today the speaker is at home.",true],["Yesterday the speaker was at the market.",false]]}},
   {id:"f2-2-2",t:"Days of the week",k:"time",w:"ahad ithnayn thulatha arbiaa khamis jumua sabt usbu",
    s:[["أَعْمَلُ يَوْمَ الْأَحَدِ.","I work on Sunday."],["أُصَلِّي فِي الْمَسْجِدِ يَوْمَ الْجُمُعَةِ.","I pray in the mosque on Friday."],["فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.","There are seven days in a week."]],
    n:{t:"“On” a day",body:["To say “on Sunday”, use يَوْمَ + the day: يَوْمَ الْأَحَدِ.","In Saudi Arabia the working week runs from Sunday to Thursday; the weekend is Friday and Saturday."],
     ex:[["يَوْمَ الْخَمِيسِ","on Thursday"],["يَوْمَ السَّبْتِ","on Saturday"]],
     q:[{q:"Which day is الْجُمُعَةُ?",o:["Friday","Thursday","Sunday","Saturday"],a:0},
        {q:"“On Monday”:",o:["يَوْمَ الِاثْنَيْنِ","يَوْمَ الثُّلَاثَاءِ","يَوْمَ الْأَرْبِعَاءِ","يَوْمَ الْأَحَدِ"],a:0}]},
    r:{ar:"أَدْرُسُ فِي الْجَامِعَةِ مِنْ يَوْمِ الْأَحَدِ إِلَى يَوْمِ الْخَمِيسِ. يَوْمَ الْجُمُعَةِ أُصَلِّي فِي الْمَسْجِدِ، وَيَوْمَ السَّبْتِ أَزُورُ جَدِّي.",en:"I study at the university from Sunday to Thursday. On Friday I pray at the mosque, and on Saturday I visit my grandfather.",q:[["The speaker visits his grandfather on Saturday.",true],["The speaker studies on Friday.",false]]}}
  ]},
  {t:"Out and about",l:[
   {id:"f2-3-1",t:"At the restaurant",k:"restaurant",w:"qaima hisab asir jaai atshan naadil uhibbu jiddan",
    s:[["قَائِمَةُ الطَّعَامِ، مِنْ فَضْلِكَ.","The menu, please."],["أَنَا جَائِعٌ جِدًّا.","I’m very hungry."],["أُحِبُّ الطَّعَامَ الْعَرَبِيَّ.","I love Arabic food."],["الْحِسَابُ، مِنْ فَضْلِكَ.","The bill, please."]],
    n:{t:"Polite requests",body:["Add مِنْ فَضْلِكَ (to a man) or مِنْ فَضْلِكِ (to a woman) to make a request polite: الْحِسَابُ، مِنْ فَضْلِكَ."],
     ex:[["الْحِسَابُ، مِنْ فَضْلِكَ.","The bill, please."],["أُرِيدُ قَهْوَةً، مِنْ فَضْلِكِ.","I’d like a coffee, please. (to a woman)"]],
     q:[{q:"Ask a waitress for the bill:",o:["الْحِسَابُ، مِنْ فَضْلِكِ.","الْحِسَابُ، مِنْ فَضْلِكَ.","الْحِسَابُ، شُكْرًا.","أَيْنَ الْحِسَابُ؟"],a:0,why:"فَضْلِكِ with kasra is for a woman."}]},
    r:{ar:"— أَهْلًا وَسَهْلًا! مَاذَا تُرِيدُ؟ — أُرِيدُ دَجَاجًا مَعَ أَرُزٍّ، وَعَصِيرَ بُرْتُقَالٍ. — حَاضِرٌ. — شُكْرًا. الطَّعَامُ لَذِيذٌ جِدًّا!",en:"— Welcome! What would you like? — I’d like chicken with rice, and an orange juice. — Certainly. — Thank you. The food is very delicious!",q:[["The customer orders orange juice.",true],["The customer doesn’t like the food.",false]]}},
   {id:"f2-3-2",t:"Shopping",k:"shopping",w:"bikam riyal ghali rakhis qamis ashtari tayyib",
    s:[["بِكَمْ هَذَا الْقَمِيصُ؟","How much is this shirt?"],["هَذَا بِعَشَرَةِ رِيَالَاتٍ.","This is ten riyals."],["هَذَا غَالٍ جِدًّا!","This is very expensive!"],["أَشْتَرِي الْخُبْزَ مِنَ السُّوقِ.","I buy bread from the market."]],
    n:{t:"“This” + noun",body:["هَذَا قَمِيصٌ means “this is a shirt”, but هَذَا الْقَمِيصُ means “this shirt”. Adding الْ to the noun turns the sentence into a phrase."],
     ex:[["هَذَا قَمِيصٌ.","This is a shirt."],["هَذَا الْقَمِيصُ جَمِيلٌ.","This shirt is beautiful."]],
     q:[{q:"“This shirt is cheap”:",o:["هَذَا الْقَمِيصُ رَخِيصٌ.","هَذَا قَمِيصٌ رَخِيصٌ.","هَذَا الْقَمِيصُ الرَّخِيصُ.","قَمِيصٌ هَذَا رَخِيصٌ."],a:0,why:"هَذَا الْقَمِيصُ = “this shirt”, then the description."}]},
    r:{ar:"— بِكَمْ هَذَا الْقَمِيصُ؟ — بِمِائَةِ رِيَالٍ. — هَذَا غَالٍ! — طَيِّبٌ، بِثَمَانِينَ رِيَالًا. — شُكْرًا، أَشْتَرِيهِ.",en:"— How much is this shirt? — A hundred riyals. — That’s expensive! — Okay, eighty riyals. — Thanks, I’ll buy it.",q:[["The final price is eighty riyals.",true],["The customer doesn’t buy the shirt.",false]]}},
   {id:"f2-3-3",t:"Directions",k:"directions",w:"yamin yasar amama khalfa shari mustaqiman matar idhhab",
    s:[["اِذْهَبْ مُسْتَقِيمًا.","Go straight ahead."],["الْمَسْجِدُ عَلَى الْيَسَارِ.","The mosque is on the left."],["السَّيَّارَةُ أَمَامَ الْبَيْتِ.","The car is in front of the house."],["الْمَطَارُ بَعِيدٌ عَنِ الْمَدِينَةِ.","The airport is far from the city."]],
    n:{t:"Giving directions",body:["اِذْهَبْ means “go!” to a man. To a woman say اِذْهَبِي.","عَلَى الْيَمِينِ = on the right · عَلَى الْيَسَارِ = on the left."],
     ex:[["اِذْهَبْ يَمِينًا.","Go right."],["اِذْهَبِي مُسْتَقِيمًا.","Go straight ahead. (to a woman)"]],
     q:[{q:"“On the right”:",o:["عَلَى الْيَمِينِ","عَلَى الْيَسَارِ","أَمَامَ","خَلْفَ"],a:0}]},
    r:{ar:"— عُذْرًا، أَيْنَ الْمَطْعَمُ؟ — اِذْهَبْ مُسْتَقِيمًا، ثُمَّ يَمِينًا. الْمَطْعَمُ عَلَى الْيَسَارِ، أَمَامَ الْمَسْجِدِ.",en:"— Excuse me, where is the restaurant? — Go straight, then right. The restaurant is on the left, in front of the mosque.",q:[["The restaurant is on the left.",true],["You turn left first.",false]]}}
  ]},
  {t:"Verbs: now",l:[
   {id:"f2-4-1",t:"I do",k:"present",w:"aktubu aqrau adhhabu ashrabu akulu adrusu amalu ataallamu",g:"present",
    s:[["أَقْرَأُ كِتَابًا.","I’m reading a book."],["أَذْهَبُ إِلَى الْعَمَلِ.","I go to work."],["أَدْرُسُ الْعَرَبِيَّةَ كُلَّ يَوْمٍ.","I study Arabic every day."],["أَشْرَبُ الْمَاءَ.","I drink water."]],
    r:{ar:"أَنَا أَعْمَلُ فِي شَرِكَةٍ. فِي الْمَسَاءِ أَدْرُسُ الْعَرَبِيَّةَ وَأَقْرَأُ كِتَابًا. أَتَعَلَّمُ كَلِمَاتٍ جَدِيدَةً كُلَّ يَوْمٍ.",en:"I work at a company. In the evening I study Arabic and read a book. I learn new words every day.",q:[["The speaker studies Arabic in the evening.",true],["The speaker works at a school.",false]]}},
   {id:"f2-4-2",t:"You, he, she, we",k:"present",w:"askunu taskunu taskunina yaskunu yamalu tadrusu nadhhabu",g:"present",
    s:[["أَسْكُنُ فِي الرِّيَاضِ.","I live in Riyadh."],["أَيْنَ تَسْكُنُ؟","Where do you live?"],["أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى.","My father works at the hospital."],["أُخْتِي تَدْرُسُ فِي الْجَامِعَةِ.","My sister studies at the university."]],
    r:{ar:"أَخِي يَعْمَلُ فِي جُدَّةَ، وَأُخْتِي تَدْرُسُ فِي مَكَّةَ. أَنَا أَسْكُنُ مَعَ أَبِي وَأُمِّي فِي الطَّائِفِ. نَذْهَبُ إِلَى جُدَّةَ كُلَّ أُسْبُوعٍ.",en:"My brother works in Jeddah, and my sister studies in Makkah. I live with my father and mother in Taif. We go to Jeddah every week.",q:[["The sister studies in Makkah.",true],["The speaker lives in Jeddah.",false]]}},
   {id:"f2-4-3",t:"Daily routine",k:"routine",w:"astayqizu usalli anamu futur thumma qabla bada kullayawm",
    s:[["أَسْتَيْقِظُ مُبَكِّرًا.","I wake up early."],["أَسْتَيْقِظُ ثُمَّ أُصَلِّي.","I wake up, then I pray."],["أَشْرَبُ الْقَهْوَةَ قَبْلَ الْعَمَلِ.","I drink coffee before work."],["بَعْدَ الْعَمَلِ أَذْهَبُ إِلَى الْبَيْتِ.","After work I go home."]],
    n:{t:"Ordering your day",body:["ثُمَّ = then · قَبْلَ = before · بَعْدَ = after.","قَبْلَ and بَعْدَ are followed by a genitive noun: قَبْلَ الْعَمَلِ, بَعْدَ الصَّلَاةِ."],
     ex:[["بَعْدَ الْفُطُورِ","after breakfast"],["قَبْلَ النَّوْمِ","before sleeping"]],
     q:[{q:"“Before work”:",o:["قَبْلَ الْعَمَلِ","بَعْدَ الْعَمَلِ","فِي الْعَمَلِ","مَعَ الْعَمَلِ"],a:0}]},
    r:{ar:"أَسْتَيْقِظُ فِي السَّاعَةِ الْخَامِسَةِ وَأُصَلِّي الْفَجْرَ. ثُمَّ آكُلُ الْفُطُورَ وَأَشْرَبُ الْقَهْوَةَ. بَعْدَ الْعَمَلِ أَقْرَأُ قَلِيلًا، وَأَنَامُ فِي السَّاعَةِ الْعَاشِرَةِ.",en:"I wake up at five o’clock and pray Fajr. Then I eat breakfast and drink coffee. After work I read a little, and I go to sleep at ten o’clock.",q:[["The speaker wakes up at five.",true],["The speaker goes to sleep at eleven.",false]]}}
  ]},
  {t:"Verbs: the past",l:[
   {id:"f2-5-1",t:"What I did",k:"past",w:"dhahabtu akaltu sharibtu katabtu qaratu darastu zurtu rajatu",g:"past",
    s:[["ذَهَبْتُ إِلَى السُّوقِ أَمْسِ.","I went to the market yesterday."],["أَكَلْتُ الْفُطُورَ.","I ate breakfast."],["قَرَأْتُ الْكِتَابَ.","I read the book."],["زُرْتُ جَدِّي.","I visited my grandfather."]],
    r:{ar:"أَمْسِ ذَهَبْتُ إِلَى الْمَكْتَبَةِ وَقَرَأْتُ كِتَابًا عَنْ تَارِيخِ مَكَّةَ. ثُمَّ زُرْتُ صَدِيقِي وَشَرِبْنَا الْقَهْوَةَ. رَجَعْتُ إِلَى الْبَيْتِ فِي الْمَسَاءِ.",en:"Yesterday I went to the library and read a book about the history of Makkah. Then I visited my friend and we drank coffee. I came back home in the evening.",q:[["The speaker read a book about Makkah.",true],["The speaker came home in the morning.",false]]}},
   {id:"f2-5-2",t:"What he and she did",k:"past",w:"dhahaba dhahabat kataba katabat safara safarat risala",g:"past",
    s:[["ذَهَبَ أَخِي إِلَى الْعَمَلِ.","My brother went to work."],["ذَهَبَتْ أُمِّي إِلَى السُّوقِ.","My mother went to the market."],["سَافَرَ أَبِي إِلَى الْقَاهِرَةِ.","My father travelled to Cairo."],["كَتَبَتْ أُخْتِي قِصَّةً.","My sister wrote a story."]],
    r:{ar:"سَافَرَ خَالِدٌ إِلَى الْقَاهِرَةِ، وَسَافَرَتْ أُخْتُهُ إِلَى لُنْدُنَ. كَتَبَ خَالِدٌ رِسَالَةً إِلَى أُخْتِهِ، وَكَتَبَتْ هِيَ رِسَالَةً إِلَيْهِ.",en:"Khalid travelled to Cairo, and his sister travelled to London. Khalid wrote a letter to his sister, and she wrote a letter to him.",q:[["Khalid’s sister travelled to London.",true],["Khalid travelled to London.",false]]}}
  ]}
 ]},
 {n:3,prem:1,units:[
  {t:"The past in full",l:[
   {id:"f3-1-1",ai:1,t:"Past tense for everyone",g:"past",k:"past",brief:"Past-tense conjugation for all persons (I, you m/f, he, she, we, you pl., they) with common verbs such as كَتَبَ، ذَهَبَ، دَرَسَ، شَرِبَ، رَجَعَ."},
   {id:"f3-1-2",ai:1,t:"What didn’t happen",g:"negation",k:"past",brief:"Negating the past with مَا + past verb (مَا ذَهَبْتُ), contrasted with لَا + present verb."},
   {id:"f3-1-3",ai:1,t:"A weekend story",g:"past",k:"past",brief:"Narrating a weekend in the past tense with sequence words: أَوَّلًا، ثُمَّ، بَعْدَ ذَلِكَ، فِي النِّهَايَةِ."}
  ]},
  {t:"Now and next",l:[
   {id:"f3-2-1",ai:1,t:"Present tense for everyone",g:"present",k:"present",brief:"Present-tense conjugation for all persons, with daily-life verbs."},
   {id:"f3-2-2",ai:1,t:"The future with سَـ and سَوْفَ",g:"future",k:"future",brief:"Making the future with سَـ and سَوْفَ; future time words (غَدًا، الْأُسْبُوعَ الْقَادِمَ)."},
   {id:"f3-2-3",ai:1,t:"Weekend plans",g:"future",k:"future",brief:"Talking about plans for the weekend and holidays in the future tense."}
  ]},
  {t:"Belonging",l:[
   {id:"f3-3-1",ai:1,t:"Iḍāfa: the X of Y",g:"idafa",k:"idafa",brief:"Two-noun iḍāfa constructions (بَابُ الْبَيْتِ، مَدِينَةُ الرِّيَاضِ) with everyday nouns."},
   {id:"f3-3-2",ai:1,t:"Iḍāfa with names and pronouns",g:"idafa",k:"idafa",brief:"Iḍāfa where the second part is a name (بَيْتُ خَالِدٍ) or a pronoun ending (سَيَّارَتُهُ)."},
   {id:"f3-3-3",ai:1,t:"Describing people",g:"agreement",k:"agreement",brief:"Describing people’s appearance and character with adjectives that agree in gender and definiteness."}
  ]},
  {t:"Travel",l:[
   {id:"f3-4-1",ai:1,t:"At the airport",k:"travel",brief:"Checking in for a flight: passport, ticket, gate, luggage, departure time."},
   {id:"f3-4-2",ai:1,t:"At the hotel",k:"travel",brief:"Booking a room, checking in, asking about breakfast, the key and the internet."},
   {id:"f3-4-3",ai:1,t:"Taking a taxi",k:"travel",brief:"Giving a destination, asking the price, simple directions in a taxi."},
   {id:"f3-4-4",ai:1,t:"At the doctor",k:"travel",brief:"Describing symptoms (headache, stomach ache, fever, cough) and understanding simple advice."}
  ]}
 ]},
 {n:4,prem:1,units:[
  {t:"Him, her, it",l:[
   {id:"f4-1-1",ai:1,t:"Object pronouns",g:"objpron",k:"objpron",brief:"Attaching object pronouns (ـنِي، ـكَ، ـكِ، ـهُ، ـهَا، ـنَا، ـهُمْ) to past and present verbs."},
   {id:"f4-1-2",ai:1,t:"Object pronouns in conversation",g:"objpron",k:"objpron",brief:"Everyday questions and answers that use object pronouns: هَلْ رَأَيْتَهُ؟ نَعَمْ، رَأَيْتُهُ."}
  ]},
  {t:"Two of everything",l:[
   {id:"f4-2-1",ai:1,t:"The dual",g:"dual",k:"dual",brief:"Forming the dual of nouns (ـَانِ / ـَيْنِ) including nouns ending in ة."},
   {id:"f4-2-2",ai:1,t:"Dual verbs and adjectives",g:"dual",k:"dual",brief:"Adjective agreement with dual nouns and simple dual verbs (هُمَا يَدْرُسَانِ)."}
  ]},
  {t:"Many things",l:[
   {id:"f4-3-1",ai:1,t:"Broken plurals",g:"plurals",k:"plurals",brief:"Common broken plural patterns (كُتُب، بُيُوت، أَوْلَاد، رِجَال، مُدُن) with everyday nouns."},
   {id:"f4-3-2",ai:1,t:"Sound plurals",g:"plurals",k:"plurals",brief:"Sound masculine (ـُونَ/ـِينَ) and sound feminine (ـَات) plurals, mainly for jobs and people."},
   {id:"f4-3-3",ai:1,t:"Plurals of things",g:"agreement",k:"agreement",brief:"Non-human plurals take feminine singular adjectives, pronouns and verbs."}
  ]},
  {t:"Better and best",l:[
   {id:"f4-4-1",ai:1,t:"Comparatives",g:"compar",k:"compar",brief:"The أَفْعَلُ مِنْ comparative with common adjectives (أَكْبَرُ، أَصْغَرُ، أَجْمَلُ، أَسْرَعُ)."},
   {id:"f4-4-2",ai:1,t:"Superlatives",g:"compar",k:"compar",brief:"Superlatives with iḍāfa (أَكْبَرُ مَدِينَةٍ) and with الْ (الْأَكْبَرُ)."}
  ]},
  {t:"Work and study",l:[
   {id:"f4-5-1",ai:1,t:"At work",k:"work",brief:"Jobs, the office, meetings, emails and colleagues."},
   {id:"f4-5-2",ai:1,t:"University life",k:"work",brief:"Subjects, lectures, exams, the library and student life."}
  ]}
 ]},
 {n:5,prem:1,units:[
  {t:"Wanting and purpose",l:[
   {id:"f5-1-1",ai:1,t:"أَنْ + the subjunctive",g:"subj",k:"subj",brief:"Using أَنْ + subjunctive after verbs of wanting, liking and being able (أُرِيدُ أَنْ، أُحِبُّ أَنْ، أَسْتَطِيعُ أَنْ)."},
   {id:"f5-1-2",ai:1,t:"لَنْ: will not",g:"subj",k:"subj",brief:"Negating the future with لَنْ + subjunctive."},
   {id:"f5-1-3",ai:1,t:"In order to: لِـ and كَيْ",g:"subj",k:"subj",brief:"Expressing purpose with لِـ، كَيْ and حَتَّى + subjunctive."}
  ]},
  {t:"Did not, do not",l:[
   {id:"f5-2-1",ai:1,t:"لَمْ + the jussive",g:"jussive",k:"jussive",brief:"Negating the past with لَمْ + jussive, including the dropped ن in plural forms."},
   {id:"f5-2-2",ai:1,t:"Commands and prohibitions",g:"jussive",k:"jussive",brief:"Imperatives (اُكْتُبْ، اِذْهَبِي) and prohibitions with لَا + jussive (لَا تَتَأَخَّرْ)."}
  ]},
  {t:"Who, which, that",l:[
   {id:"f5-3-1",ai:1,t:"Relative pronouns",g:"relative",k:"relative",brief:"Relative clauses with الَّذِي، الَّتِي، الَّذِينَ after definite nouns."},
   {id:"f5-3-2",ai:1,t:"Clauses without a pronoun",g:"relative",k:"relative",brief:"Relative clauses after indefinite nouns, which use no relative pronoun."}
  ]},
  {t:"It was done",l:[
   {id:"f5-4-1",ai:1,t:"The passive",g:"passive",k:"passive",brief:"Past and present passive of simple verbs (كُتِبَ، يُكْتَبُ، فُتِحَ)."},
   {id:"f5-4-2",ai:1,t:"The passive in the news",g:"passive",k:"passive",brief:"Common passive verbs in news reports (أُعْلِنَ، اُفْتُتِحَ، تَمَّ)."}
  ]},
  {t:"News and media",l:[
   {id:"f5-5-1",ai:1,t:"Reading headlines",k:"media",brief:"Vocabulary and structures of Arabic news headlines."},
   {id:"f5-5-2",ai:1,t:"Talking about current events",k:"media",brief:"Expressing opinions about news: أَعْتَقِدُ أَنَّ، فِي رَأْيِي، مِنَ الْمُهِمِّ أَنْ."}
  ]}
 ]},
 {n:6,prem:1,units:[
  {t:"Case endings",l:[
   {id:"f6-1-1",ai:1,t:"Nominative, accusative, genitive",g:"cases",k:"cases",brief:"Identifying and producing the three cases in full sentences."},
   {id:"f6-1-2",ai:1,t:"Diptotes",g:"cases",k:"cases",brief:"Nouns that never take tanwīn (names, أَفْعَلُ, broken plurals like مَسَاجِدُ) and their genitive in ـَ."}
  ]},
  {t:"Kāna, inna and their sisters",l:[
   {id:"f6-2-1",ai:1,t:"Kāna and its sisters",g:"kana",k:"kana",brief:"كَانَ، صَارَ، أَصْبَحَ، لَيْسَ، مَا زَالَ with an accusative predicate."},
   {id:"f6-2-2",ai:1,t:"Inna and its sisters",g:"inna",k:"inna",brief:"إِنَّ، أَنَّ، لَكِنَّ، كَأَنَّ، لَعَلَّ، لَيْتَ with an accusative subject."}
  ]},
  {t:"Weak verbs",l:[
   {id:"f6-3-1",ai:1,t:"Hollow verbs",g:"weak",k:"weak",brief:"Hollow verbs such as قَالَ، كَانَ، زَارَ، نَامَ in past and present."},
   {id:"f6-3-2",ai:1,t:"Defective and assimilated verbs",g:"weak",k:"weak",brief:"Defective verbs (مَشَى، دَعَا، نَسِيَ) and assimilated verbs (وَصَلَ، وَجَدَ)."}
  ]},
  {t:"Verb forms",l:[
   {id:"f6-4-1",ai:1,t:"Forms II–IV",g:"forms",k:"forms",brief:"Verb forms II (فَعَّلَ), III (فَاعَلَ) and IV (أَفْعَلَ) with their typical meanings."},
   {id:"f6-4-2",ai:1,t:"Forms V–X",g:"forms",k:"forms",brief:"Verb forms V (تَفَعَّلَ), VI (تَفَاعَلَ), VII (اِنْفَعَلَ), VIII (اِفْتَعَلَ) and X (اِسْتَفْعَلَ)."}
  ]},
  {t:"Conditions",l:[
   {id:"f6-5-1",ai:1,t:"إِنْ and إِذَا",g:"cond",k:"cond",brief:"Real conditions with إِنْ (jussive) and إِذَا (past), including فَـ in the answer."},
   {id:"f6-5-2",ai:1,t:"لَوْ: unreal conditions",g:"cond",k:"cond",brief:"Unreal conditions with لَوْ … لَـ."}
  ]},
  {t:"Authentic texts",l:[
   {id:"f6-6-1",ai:1,t:"Reading an opinion article",k:"media",brief:"A short opinion article in formal MSA with connectors (لِذَلِكَ، بِالْإِضَافَةِ إِلَى، مِنْ نَاحِيَةٍ أُخْرَى)."},
   {id:"f6-6-2",ai:1,t:"Formal speech and writing",k:"media",brief:"Formal openings and closings in speeches and letters (أَيُّهَا الْحُضُورُ الْكِرَامُ، وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ)."}
  ]}
 ]}
 ]},
{id:"saudi",name:"Saudi Arabic",short:"Saudi",ar:"اللَّهْجَة السُّعُودِيَّة",tag:"Dialect",
 desc:"Everyday spoken Arabic in Saudi Arabia. Clearly labelled as dialect — not Fusha.",
 levels:[{n:1,units:[
  {t:"Saudi essentials",l:[
   {id:"s1-1-1",t:"Greetings, Saudi style",k:"sa_greet",w:"sa_hala sa_halawalla sa_kefak sa_kefik sa_shlonak sa_wish",
    s:[["هَلَا وَاللهْ! كَيْفَك؟","Hey! How are you?"],["وِشْ أَخْبَارَك؟","What’s new with you?"],["هَلَا نُورَة، كَيْفِك؟","Hi Noura, how are you?"]],
    n:{t:"Fusha vs Saudi",body:["These phrases are Saudi dialect, used in everyday speech — not Modern Standard Arabic.","Fusha كَيْفَ حَالُكَ؟ becomes كَيْفَك؟ or شْلُونَك؟; Fusha مَاذَا becomes وِشْ.","Dialect is usually written without vowel marks; the marks here only help you read."],
     ex:[["كَيْفَ حَالُكَ؟ ← كَيْفَك؟","How are you?"],["مَا أَخْبَارُكَ؟ ← وِشْ أَخْبَارَك؟","What’s new?"]],
     q:[{q:"The Saudi way to ask a man “how are you?”:",o:["كَيْفَك؟","كَيْفِك؟","وِين؟","بِكَمْ ذَا؟"],a:0}]},
    r:{ar:"— هَلَا وَاللهْ يَا خَالِد! كَيْفَك؟ — هَلَا بِك! زَيْن، الْحَمْدُ لِلّٰه. وِشْ أَخْبَارَك؟ — تَمَام.",en:"— Hey Khalid! How are you? — Hi! Good, praise God. What’s new with you? — All good.",q:[["Khalid is doing well.",true],["They are speaking Fusha.",false]]}},
   {id:"s1-1-2",t:"Thanks and replies",k:"sa_polite",w:"sa_zen sa_tamam sa_mashkur sa_yatik sa_yafik sa_adi",
    s:[["أَنَا زَيْن، الْحَمْدُ لِلّٰه.","I’m good, praise God."],["مَشْكُور يَا أَخُوي.","Thanks, brother."],["يِعْطِيك الْعَافْيَة.","Thank you (for your effort)."]],
    n:{t:"يِعْطِيك الْعَافْيَة",body:["Saudis say يِعْطِيك الْعَافْيَة (“may God give you health”) to thank someone for their work or effort — a shopkeeper, a driver, a colleague.","The reply is اللهْ يِعَافِيك (“may God keep you well”)."],
     ex:[["— يِعْطِيك الْعَافْيَة. — اللهْ يِعَافِيك.","— Thanks for your work. — And you."]],
     q:[{q:"Reply to يِعْطِيك الْعَافْيَة:",o:["اللهْ يِعَافِيك","عَادِي","يَلَّا","وِين؟"],a:0}]},
    r:{ar:"— يِعْطِيك الْعَافْيَة يَا أَبُو سَعْد. — اللهْ يِعَافِيك! تَبْغَى شَيّ ثَانِي؟ — لَا، مَشْكُور.",en:"— Thanks for your help, Abu Saad. — You’re welcome! Do you want anything else? — No, thanks.",q:[["The customer wants something else.",false],["Abu Saad replies politely.",true]]}},
   {id:"s1-1-3",t:"Everyday needs",k:"sa_needs",w:"sa_abgha sa_wen sa_bikam sa_eh sa_yalla sa_insha sa_law sa_bukra",
    s:[["أَبْغَى قَهْوَة لَوْ سَمَحْت.","I’d like a coffee, please."],["وِين الْمَسْجِد؟","Where’s the mosque?"],["بِكَمْ ذَا؟","How much is this?"],["أَشُوفَك بُكْرَة إِنْ شَاءَ اللهْ.","See you tomorrow, God willing."]],
    n:{t:"Saudi everyday words",body:["أَبْغَى = I want (Fusha أُرِيدُ). Some Najdis say أَبِي instead.","وِين = where (Fusha أَيْنَ) · ذَا = this (Fusha هَذَا) · إِيه = yes (Fusha نَعَمْ) · بُكْرَة = tomorrow (Fusha غَدًا)."],
     ex:[["أُرِيدُ ← أَبْغَى","I want"],["أَيْنَ ← وِين","where"]],
     q:[{q:"In Saudi dialect, “where?” is:",o:["وِين؟","أَيْنَ؟","وِشْ؟","كَيْف؟"],a:0,why:"أَيْنَ is the Fusha form; وِين is Saudi."}]},
    r:{ar:"— لَوْ سَمَحْت، بِكَمْ ذَا الْعِطْر؟ — بِمِيتَيْن رِيَال. — غَالِي! — طَيِّب، لَك بِمِيَّة وْخَمْسِين. — إِيه، أَبْغَاه.",en:"— Excuse me, how much is this perfume? — Two hundred riyals. — That’s expensive! — Okay, for you a hundred and fifty. — Yes, I’ll take it.",q:[["The final price is 150 riyals.",true],["The customer doesn’t buy the perfume.",false]]}}
  ]},
  {t:"Out and about",prem:1,l:[
   {id:"s2-1",ai:1,t:"At the coffee shop",k:"sa_needs",brief:"Ordering coffee and snacks in Saudi dialect (أَبْغَى، عَطْنِي، كَمِ الْحِسَاب)."},
   {id:"s2-2",ai:1,t:"Shopping and bargaining",k:"sa_needs",brief:"Prices, sizes and friendly bargaining in a Saudi market."},
   {id:"s2-3",ai:1,t:"Taxis and directions",k:"sa_needs",brief:"Telling a driver where to go, turns, stopping, paying — Saudi dialect."}
  ]},
  {t:"Daily life",prem:1,l:[
   {id:"s3-1",ai:1,t:"Talking about your day",k:"sa_greet",brief:"Describing your day and routine in Saudi dialect."},
   {id:"s3-2",ai:1,t:"Family and friends",k:"sa_greet",brief:"Talking about family members and friends in Saudi dialect."},
   {id:"s3-3",ai:1,t:"Making plans",k:"sa_greet",brief:"Inviting someone, agreeing on a time and place (نِطْلَع، مَتَى تِفْضَى؟) in Saudi dialect."}
  ]}
 ]}]},
{id:"quran",name:"Qur’anic Arabic",short:"Qur’anic",ar:"لُغَةُ الْقُرْآنِ",tag:"Understanding the Qur’an",
 desc:"Word-by-word understanding of short surahs and core Qur’anic vocabulary.",
 levels:[{n:1,units:[
  {t:"Sūrat al-Fātiḥa",l:[
   {id:"q1-1-1",t:"Bismillāh and praise",k:"quran",w:"q_bism q_allah q_rahman q_rahim q_hamd q_rabb q_alamin",quran:1,
    s:[["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","In the name of Allah, the All-Merciful, the Ever-Merciful"],["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","All praise belongs to Allah, Lord of all the worlds"],["الرَّحْمَٰنِ الرَّحِيمِ","the All-Merciful, the Ever-Merciful"]],
    n:{t:"Roots unlock the Qur’an",body:["Most Arabic words grow from a three-letter root. ر ح م carries the idea of mercy: رَحْمَٰن, رَحِيم and رَحْمَة (mercy) all come from it.","لِلَّهِ = لِـ (“for, belongs to”) + اللَّه."],
     ex:[["رَحْمَةٌ","mercy"],["الرَّحْمَٰنُ","the All-Merciful"],["الرَّحِيمُ","the Ever-Merciful"]],
     q:[{q:"Which root carries the idea of mercy?",o:["ر ح م","ح م د","ر ب ب","ع ل م"],a:0},
        {q:"لِلَّهِ means:",o:["for Allah; belongs to Allah","from Allah","with Allah","the name of Allah"],a:0}]},
    r:{ar:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ",en:"In the name of Allah, the All-Merciful, the Ever-Merciful. All praise belongs to Allah, Lord of all the worlds; the All-Merciful, the Ever-Merciful. (Plain-language meaning, not a formal translation.)",q:[["الْحَمْدُ means “praise”.",true],["رَبِّ means “mercy”.",false]]}},
   {id:"q1-1-2",t:"Master of the Day",k:"quran",w:"q_malik q_yawm q_din q_iyyaka q_nabudu q_nastain",quran:1,
    s:[["مَالِكِ يَوْمِ الدِّينِ","Master of the Day of Judgement"],["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","You alone we worship, and You alone we ask for help"]],
    n:{t:"نَـ means “we”",body:["A present-tense verb beginning with نَـ means “we”: نَعْبُدُ (we worship), نَسْتَعِينُ (we ask for help).","Putting إِيَّاكَ first stresses “You alone”."],
     ex:[["نَعْبُدُ","we worship"],["نَسْتَعِينُ","we ask for help"]],
     q:[{q:"نَعْبُدُ means:",o:["we worship","I worship","they worship","you worship"],a:0}]},
    r:{ar:"مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",en:"Master of the Day of Judgement. You alone we worship, and You alone we ask for help. (Plain-language meaning.)",q:[["نَسْتَعِينُ means “we ask for help”.",true],["يَوْمِ means “night”.",false]]}},
   {id:"q1-1-3",t:"The straight path",k:"quran",w:"q_ihdina q_sirat q_mustaqim q_alladhina q_anamta q_alayhim q_ghayr q_maghdub q_dallin",quran:1,
    s:[["اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","Guide us to the straight path"],["صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ","the path of those You have blessed"],["غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ","not of those who earned anger, nor of those who went astray"]],
    n:{t:"Endings you can hear",body:["ـنَا means “us, our”: اهْدِنَا (guide us).","ـهِمْ means “them”: عَلَيْهِمْ (upon them).","ـتَ means “You did”: أَنْعَمْتَ (You blessed)."],
     ex:[["اهْدِنَا","guide us"],["عَلَيْهِمْ","upon them"],["أَنْعَمْتَ","You blessed"]],
     q:[{q:"In اهْدِنَا, the ending ـنَا means:",o:["us","them","you","me"],a:0}]},
    r:{ar:"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",en:"Guide us to the straight path — the path of those You have blessed, not of those who earned anger, nor of those who went astray. (Plain-language meaning.)",q:[["الصِّرَاطَ means “the path”.",true],["الضَّالِّينَ means “the blessed”.",false]]}}
  ]},
  {t:"Short surahs",l:[
   {id:"q1-2-1",t:"Sūrat al-Ikhlāṣ",k:"quran",w:"q_qul q_ahad q_samad q_lam q_yalid q_yulad q_yakun q_kufuwan",quran:1,
    s:[["قُلْ هُوَ اللَّهُ أَحَدٌ","Say: He is Allah, One"],["اللَّهُ الصَّمَدُ","Allah, the Eternal Refuge"],["لَمْ يَلِدْ وَلَمْ يُولَدْ","He did not beget, nor was He born"],["وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ","and there is none equal to Him"]],
    n:{t:"لَمْ = “did not”",body:["لَمْ + a present-tense verb means “did not”: لَمْ يَلِدْ (He did not beget).","يَلِدْ and يُولَدْ come from the same root و ل د (birth) — one active, one passive."],
     ex:[["لَمْ يَلِدْ","He did not beget"],["لَمْ يُولَدْ","He was not born"]],
     q:[{q:"لَمْ means:",o:["did not","will not","is not","never"],a:0}]},
    r:{ar:"قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",en:"Say: He is Allah, One. Allah, the Eternal Refuge. He did not beget, nor was He born, and there is none equal to Him. (Plain-language meaning.)",q:[["أَحَدٌ means “One”.",true],["لَمْ يُولَدْ means “He will be born”.",false]]}},
   {id:"q1-2-2",t:"Sūrat al-ʿAṣr",k:"quran",w:"q_asr q_insan q_khusr q_illa q_amanu q_amilu q_salihat q_tawasaw q_haqq q_sabr",quran:1,
    s:[["وَالْعَصْرِ","By time"],["إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ","Humankind is surely in loss"],["إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ","except those who believe and do good deeds"],["وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ","and urge one another to the truth and to patience"]],
    n:{t:"ـُوا means “they did”",body:["A past verb ending in ـُوا means “they”: آمَنُوا (they believed), عَمِلُوا (they did), تَوَاصَوْا (they urged one another).","The alif after ـُوا is written but not pronounced."],
     ex:[["آمَنُوا","they believed"],["عَمِلُوا","they did"]],
     q:[{q:"عَمِلُوا means:",o:["they did","he did","we did","do!"],a:0}]},
    r:{ar:"وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",en:"By time! Humankind is surely in loss, except those who believe, do good deeds, and urge one another to the truth and to patience. (Plain-language meaning.)",q:[["الصَّبْرِ means “patience”.",true],["خُسْرٍ means “success”.",false]]}}
  ]},
  {t:"Core Qur’anic words",prem:1,l:[
   {id:"q3-1",ai:1,t:"Words of worship",k:"quran",brief:"High-frequency Qur’anic words about worship: صَلَاة، زَكَاة، صَوْم، ذِكْر، دُعَاء، تَقْوَى."},
   {id:"q3-2",ai:1,t:"People and life",k:"quran",brief:"High-frequency Qur’anic words about people and life: نَاس، قَوْم، أَرْض، سَمَاء، حَيَاة، مَوْت."},
   {id:"q3-3",ai:1,t:"Common particles",k:"quran",brief:"The most frequent small words: فِي، مِنْ، إِلَى، عَلَى، إِنَّ، لَا، مَا، الَّذِي."}
  ]},
  {t:"Roots in the Qur’an",prem:1,l:[
   {id:"q4-1",ai:1,t:"ر ح م and ع ل م",k:"quran",brief:"Words from the roots ر ح م (mercy) and ع ل م (knowledge) that appear in the Qur’an."},
   {id:"q4-2",ai:1,t:"ك ت ب and ق و ل",k:"quran",brief:"Words from the roots ك ت ب (writing) and ق و ل (saying) that appear in the Qur’an."}
  ]}
 ]}]}
];

/* ---------- Graded reading: stories (verified) ---------- */
const STORIES = [
{id:"st1",lv:3,t:"A trip to AlUla",ar:"رِحْلَةٌ إِلَى الْعُلَا",
 text:"فِي الشِّتَاءِ الْمَاضِي سَافَرْتُ مَعَ عَائِلَتِي إِلَى الْعُلَا. رَكِبْنَا السَّيَّارَةَ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ فِي الصَّبَاحِ الْبَاكِرِ، وَوَصَلْنَا بَعْدَ أَرْبَعِ سَاعَاتٍ. كَانَ الْجَوُّ بَارِدًا وَجَمِيلًا. زُرْنَا الْجِبَالَ وَالْآثَارَ الْقَدِيمَةَ، وَأَخَذَ أَبِي صُوَرًا كَثِيرَةً. فِي اللَّيْلِ جَلَسْنَا تَحْتَ النُّجُومِ وَشَرِبْنَا الْقَهْوَةَ مَعَ التَّمْرِ. كَانَتْ رِحْلَةً لَا أَنْسَاهَا.",
 en:"Last winter I travelled with my family to AlUla. We set off by car from Madinah early in the morning and arrived four hours later. The weather was cold and beautiful. We visited the mountains and the ancient ruins, and my father took lots of photos. At night we sat under the stars and drank coffee with dates. It was a trip I will never forget.",
 q:[["They travelled in summer.",false],["The journey took four hours.",true],["They drank coffee at night.",true]]},
{id:"st2",lv:3,t:"First day at work",ar:"أَوَّلُ يَوْمٍ فِي الْعَمَلِ",
 text:"اِسْمِي نُورَةُ، وَأَنَا مُهَنْدِسَةٌ. أَمْسِ كَانَ أَوَّلَ يَوْمٍ لِي فِي شَرِكَةٍ جَدِيدَةٍ فِي الرِّيَاضِ. اِسْتَيْقَظْتُ مُبَكِّرًا لِأَنَّنِي كُنْتُ قَلِقَةً قَلِيلًا. عِنْدَمَا وَصَلْتُ، رَحَّبَ بِي الْمُدِيرُ وَعَرَّفَنِي عَلَى زُمَلَائِي. كَانُوا لُطَفَاءَ جِدًّا. فِي الظُّهْرِ أَكَلْنَا الْغَدَاءَ مَعًا، وَتَكَلَّمْنَا عَنِ الْمَشْرُوعِ الْجَدِيدِ. رَجَعْتُ إِلَى الْبَيْتِ سَعِيدَةً.",
 en:"My name is Noura, and I’m an engineer. Yesterday was my first day at a new company in Riyadh. I woke up early because I was a little nervous. When I arrived, the manager welcomed me and introduced me to my colleagues. They were very kind. At noon we had lunch together and talked about the new project. I went home happy.",
 q:[["Noura is a doctor.",false],["Her colleagues were kind.",true],["She had lunch alone.",false]]},
{id:"st3",lv:4,t:"At the vegetable market",ar:"فِي سُوقِ الْخُضَارِ",
 text:"ذَهَبَ سَلْمَانُ إِلَى سُوقِ الْخُضَارِ لِيَشْتَرِيَ طَمَاطِمَ وَبَصَلًا. سَأَلَ الْبَائِعَ: «بِكَمْ كِيلُو الطَّمَاطِمِ؟» قَالَ الْبَائِعُ: «بِخَمْسَةِ رِيَالَاتٍ.» اِشْتَرَى سَلْمَانُ كِيلُوَيْنِ مِنَ الطَّمَاطِمِ وَكِيلُو مِنَ الْبَصَلِ، ثُمَّ تَذَكَّرَ أَنَّ أُمَّهُ طَلَبَتْ مِنْهُ لَيْمُونًا أَيْضًا. رَجَعَ إِلَى الْبَائِعِ وَاشْتَرَى اللَّيْمُونَ، وَدَفَعَ عِشْرِينَ رِيَالًا.",
 en:"Salman went to the vegetable market to buy tomatoes and onions. He asked the seller, “How much is a kilo of tomatoes?” The seller said, “Five riyals.” Salman bought two kilos of tomatoes and a kilo of onions, then remembered that his mother had asked him for lemons too. He went back to the seller, bought the lemons and paid twenty riyals.",
 q:[["A kilo of tomatoes costs five riyals.",true],["Salman forgot the lemons in the end.",false],["Salman paid twenty riyals.",true]]}
];

/* ---------- Placement test (adaptive) ---------- */
const PLACEMENT = [
 {d:1,s:"alphabet",q:"Which letter is this?",big:"ب",o:["bāʾ (b)","tāʾ (t)","nūn (n)","yāʾ (y)"],a:0},
 {d:1,s:"alphabet",q:"Which letter makes the “sh” sound?",o:["ش","س","ص","ث"],a:0,ar:1},
 {d:1,s:"vocab",q:"What does this mean?",big:"شُكْرًا",o:["Thank you","Hello","Goodbye","Please"],a:0},
 {d:1,s:"listening",q:"What did you hear?",play:"مَاءٌ",o:["مَاءٌ","بَابٌ","نُورٌ","يَدٌ"],a:0,ar:1},
 {d:1,s:"vocab",q:"How do you say “house”?",o:["بَيْتٌ","كِتَابٌ","قَلَمٌ","بَابٌ"],a:0,ar:1},
 {d:1,s:"speaking",speak:"أَنَا بِخَيْرٍ، شُكْرًا.",en:"I’m fine, thanks.",tr:"anā bi-khayrin, shukran."},
 {d:2,s:"grammar",q:"“This is a car”: ___ سَيَّارَةٌ.",o:["هَذِهِ","هَذَا","هُوَ","أَنَا"],a:0,ar:1},
 {d:2,s:"reading",q:"What does this mean?",big:"أَنَا مِنْ مِصْرَ.",o:["I am from Egypt.","I live in Egypt.","He is from Egypt.","I went to Egypt."],a:0},
 {d:2,s:"listening",q:"What did you hear?",play:"أَيْنَ تَسْكُنُ؟",o:["أَيْنَ تَسْكُنُ؟","أَيْنَ تَعْمَلُ؟","أَيْنَ تَذْهَبُ؟"],a:0,ar:1},
 {d:2,s:"vocab",q:"What does this mean?",big:"مَدْرَسَةٌ",o:["school","library","office","city"],a:0},
 {d:2,s:"alphabet",q:"Which word says “kitāb”?",o:["كِتَابٌ","كَاتِبٌ","مَكْتَبٌ","كُتُبٌ"],a:0,ar:1},
 {d:3,s:"grammar",q:"“I went to the market yesterday”: ___ إِلَى السُّوقِ أَمْسِ.",o:["ذَهَبْتُ","أَذْهَبُ","سَأَذْهَبُ","ذَهَبَتْ"],a:0,ar:1},
 {d:3,s:"grammar",q:"“My book” is:",o:["كِتَابِي","كِتَابُكَ","كِتَابُهُ","الْكِتَابُ"],a:0,ar:1},
 {d:3,s:"reading",q:"Where does Salma live?",big:"اِسْمِي سَلْمَى. أَنَا طَالِبَةٌ فِي الْجَامِعَةِ. أَسْكُنُ فِي جُدَّةَ مَعَ عَائِلَتِي.",o:["In Jeddah","In Riyadh","At the university","With her friend"],a:0},
 {d:3,s:"translation",q:"Translate: “The mosque is near.”",o:["الْمَسْجِدُ قَرِيبٌ.","الْمَسْجِدُ بَعِيدٌ.","الْمَسْجِدُ كَبِيرٌ.","الْمَسْجِدُ الْقَرِيبُ"],a:0,ar:1},
 {d:3,s:"listening",q:"Who went to the market?",play:"ذَهَبَتْ أُمِّي إِلَى السُّوقِ.",o:["My mother","My father","My sister","I did"],a:0},
 {d:3,s:"grammar",q:"“I am not a doctor”: أَنَا ___ طَبِيبًا.",o:["لَسْتُ","لَيْسَ","لَيْسَتْ","لَا"],a:0,ar:1},
 {d:3,s:"speaking",speak:"ذَهَبْتُ إِلَى السُّوقِ أَمْسِ.",en:"I went to the market yesterday.",tr:"dhahabtu ilā s-sūqi amsi."},
 {d:4,s:"grammar",q:"“The door of the house”:",o:["بَابُ الْبَيْتِ","الْبَابُ الْبَيْتِ","بَابٌ بَيْتٌ","الْبَابُ بَيْتٌ"],a:0,ar:1},
 {d:4,s:"grammar",q:"“Tomorrow I will travel”: غَدًا ___ إِلَى مَكَّةَ.",o:["سَأُسَافِرُ","سَافَرْتُ","أُسَافِرَ","سَافِرْ"],a:0,ar:1},
 {d:4,s:"vocab",q:"The plural of كِتَابٌ is:",o:["كُتُبٌ","كِتَابَاتٌ","كَاتِبُونَ","مَكَاتِبُ"],a:0,ar:1},
 {d:4,s:"grammar",q:"“Two students” (as the subject):",o:["طَالِبَانِ","طُلَّابٌ","طَالِبُونَ","طَالِبَيْنِ"],a:0,ar:1},
 {d:4,s:"grammar",q:"“Riyadh is bigger than Jeddah”: الرِّيَاضُ ___ مِنْ جُدَّةَ.",o:["أَكْبَرُ","كَبِيرٌ","الْكَبِيرُ","كُبْرَى"],a:0,ar:1},
 {d:4,s:"reading",q:"What did they do after visiting the mosque?",big:"سَافَرَ خَالِدٌ إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ مَعَ عَائِلَتِهِ. زَارُوا الْمَسْجِدَ النَّبَوِيَّ، ثُمَّ أَكَلُوا فِي مَطْعَمٍ قَرِيبٍ.",o:["They ate at a nearby restaurant","They went home","They travelled to Makkah","They visited a friend"],a:0},
 {d:4,s:"grammar",q:"“I saw him”:",o:["رَأَيْتُهُ","رَأَيْتُهَا","رَآنِي","رَأَيْتُكَ"],a:0,ar:1},
 {d:5,s:"grammar",q:"“He will not go”: لَنْ ___",o:["يَذْهَبَ","يَذْهَبُ","يَذْهَبْ","ذَهَبَ"],a:0,ar:1},
 {d:5,s:"grammar",q:"“He did not go”: لَمْ ___",o:["يَذْهَبْ","يَذْهَبُ","يَذْهَبَ","ذَهَبَ"],a:0,ar:1},
 {d:5,s:"grammar",q:"“The girl who studies here”: الْبِنْتُ ___ تَدْرُسُ هُنَا.",o:["الَّتِي","الَّذِي","الَّذِينَ","مَا"],a:0,ar:1},
 {d:5,s:"grammar",q:"“The book was written”: ___ الْكِتَابُ.",o:["كُتِبَ","كَتَبَ","يَكْتُبُ","كَاتِبٌ"],a:0,ar:1},
 {d:5,s:"listening",q:"Why does the speaker want to learn Arabic?",play:"أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ لِأَفْهَمَ الْقُرْآنَ.",o:["To understand the Qur’an","To travel","For work","To talk to friends"],a:0},
 {d:6,s:"grammar",q:"إِنَّ ___ مُجْتَهِدٌ.",o:["الطَّالِبَ","الطَّالِبُ","الطَّالِبِ","طَالِبٌ"],a:0,ar:1},
 {d:6,s:"grammar",q:"“The weather was beautiful”: كَانَ الْجَوُّ ___",o:["جَمِيلًا","جَمِيلٌ","جَمِيلٍ","الْجَمِيلُ"],a:0,ar:1},
 {d:6,s:"vocab",q:"اِسْتَغْفَرَ (Form X) means:",o:["he asked for forgiveness","he forgave","he was forgiven","forgiveness"],a:0},
 {d:6,s:"grammar",q:"“If you study, you will succeed”: إِنْ تَدْرُسْ ___",o:["تَنْجَحْ","تَنْجَحُ","نَجَحْتَ","تَنْجَحَ"],a:0,ar:1},
 {d:6,s:"reading",q:"What does the sentence say about Arabic?",big:"تُعَدُّ اللُّغَةُ الْعَرَبِيَّةُ مِنْ أَكْثَرِ اللُّغَاتِ انْتِشَارًا فِي الْعَالَمِ.",o:["It is one of the most widely spoken languages in the world","It is the oldest language in the world","It is difficult to learn","It is only spoken in Arabia"],a:0}
];

/* ---------- Conversation scenarios ---------- */
const SCEN = [
 {id:"meet",en:"Meeting someone",ar:"تَعَارُفٌ",role:"a friendly person the student has just met at a gathering",brief:"Two people meet for the first time and introduce themselves."},
 {id:"restaurant",en:"Restaurant",ar:"مَطْعَمٌ",role:"a waiter in a restaurant in Riyadh",brief:"The student is a customer ordering food and drinks."},
 {id:"airport",en:"Airport",ar:"مَطَارٌ",role:"an airline check-in agent",brief:"The student is checking in for a flight."},
 {id:"hotel",en:"Hotel",ar:"فُنْدُقٌ",role:"a hotel receptionist",brief:"The student is checking in to a hotel."},
 {id:"shopping",en:"Shopping",ar:"تَسَوُّقٌ",role:"a shopkeeper in a market",brief:"The student wants to buy something and asks about prices."},
 {id:"taxi",en:"Taxi",ar:"سَيَّارَةُ أُجْرَةٍ",role:"a taxi driver",brief:"The student takes a taxi to a destination of their choice."},
 {id:"directions",en:"Asking directions",ar:"السُّؤَالُ عَنِ الطَّرِيقِ",role:"a helpful passer-by",brief:"The student is lost and asks the way."},
 {id:"mosque",en:"Mosque",ar:"الْمَسْجِدُ",role:"a friendly worshipper chatting after prayer",brief:"A friendly chat after prayer at the mosque."},
 {id:"university",en:"University",ar:"الْجَامِعَةُ",role:"a fellow student",brief:"Two students chat about their studies and classes."},
 {id:"work",en:"Work",ar:"الْعَمَلُ",role:"a new colleague",brief:"Colleagues talk about their jobs and their day."},
 {id:"doctor",en:"Doctor",ar:"عِنْدَ الطَّبِيبِ",role:"a doctor at a clinic",brief:"The student describes how they feel to a doctor."},
 {id:"family",en:"Family",ar:"الْعَائِلَةُ",role:"a friend asking about family",brief:"Talking about family members."},
 {id:"travel",en:"Travelling",ar:"السَّفَرُ",role:"a fellow traveller",brief:"Chatting about trips and travel plans."},
 {id:"daily",en:"Daily life",ar:"الْحَيَاةُ الْيَوْمِيَّةُ",role:"a friend",brief:"Chatting about daily routines and today."},
 {id:"free",en:"Free talk",ar:"حَدِيثٌ حُرٌّ",role:"a friendly Arabic teacher",brief:"An open conversation about anything the student likes."}
];

/* ---------- Skill labels ---------- */
const TAGS = {
 roots:"Word roots",verbs:"Verb forms",
 script:"Arabic script",greetings:"Greetings",intro:"Introductions",countries:"Countries",pronouns:"Pronouns",family:"Family words",
 demonstratives:"This and that",gender:"Masculine and feminine",numbers:"Numbers",food:"Food and drink",places:"Places",adjectives:"Describing words",
 questions:"Question words",definite:"“The” (al-)",possessives:"Possessive endings",prepositions:"Prepositions",negation:"Negation",time:"Time words",
 restaurant:"Restaurant words",shopping:"Shopping",directions:"Directions",present:"Present tense",routine:"Daily routine",past:"Past tense",
 future:"Future",objpron:"Object pronouns",idafa:"Iḍāfa",agreement:"Agreement",dual:"The dual",plurals:"Plurals",compar:"Comparatives",
 cases:"Case endings",subj:"Subjunctive",jussive:"Jussive",weak:"Weak verbs",forms:"Verb forms",passive:"The passive",relative:"Relative clauses",
 cond:"Conditionals",kana:"Kāna and sisters",inna:"Inna and sisters",nominal:"Sentences without “is”",listening:"Listening",reading:"Reading",
 speaking:"Pronunciation",writing:"Writing",vocabulary:"Vocabulary",word_order:"Word order",naturalness:"Natural phrasing",
 people:"People",objects:"Everyday objects",travel:"Travel",work:"Work and study",media:"News and media",
 sa_greet:"Saudi greetings",sa_polite:"Saudi politeness",sa_needs:"Saudi everyday phrases",quran:"Qur’anic words",
 fatiha:"Al-Fātiḥa",ikhlas:"Al-Ikhlāṣ",asr:"Al-ʿAṣr",mine:"My words"
};
/* Words that mean (almost) the same thing — never offered as wrong options for each other */
const SYN = [["marhaban","ahlan","ahlanwasahlan"],["sabah","sabahnur"],["sa_zen","sa_tamam"],["sa_kefak","sa_shlonak"],["sa_hala","sa_halawalla"],["sa_mashkur","sa_yatik"],["q_rahman","q_rahim"],["la","laysa"],["kayfa","kayfaq"]];
const GRAM_TAGS = ["nominal","pronouns","gender","definite","demonstratives","adjectives","possessives","prepositions","negation","questions","present","past","future","objpron","idafa","agreement","dual","plurals","compar","cases","subj","jussive","weak","forms","passive","relative","cond","kana","inna"];
const AI_SKILLS = ["gender","definite","pronouns","possessives","prepositions","negation","questions","present","past","future","idafa","agreement","dual","plurals","compar","objpron","cases","subj","jussive","weak","forms","passive","relative","cond","kana","inna","vocabulary","word_order","naturalness"];
