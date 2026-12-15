'use strict';
/* ════════════════════════════════════════════════════════════
   خَمِّنْهَا بِلا نُقَط
   ١ بنك العبارات · ٢ محرك إزالة النقاط · ٣ التحقق من الإجابة
   ٤ الحفظ · ٥ الصوت · ٦ سير اللعبة · ٧ النتائج · ٨ لوحة التحكم
   ════════════════════════════════════════════════════════════ */

/* ── ١ بنك العبارات ─────────────────────────────────────────
   [التصنيف, المستوى, العبارة, القائل أو المصدر, شرح قصير]
   العلامة / تفصل بين شطري البيت، ولا تُحسب من الإجابة.          */
const CATEGORIES = { poetry: 'أبيات شعر عربية', proverbs: 'أمثال وحكم عربية', sayings: 'أقوال وعبارات شهيرة' };
const CATEGORY_TAG = { poetry: 'بيت شعر', proverbs: 'مثل أو حكمة', sayings: 'قول شهير' };
const LEVELS = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };

const BANK = [
/* الشعر: سهل */
['poetry','easy','قُمْ للمعلِّمِ وَفِّهِ التبجيلا','أحمد شوقي','عجزه: «كاد المعلِّمُ أن يكونَ رسولا». وهو مطلع قصيدته في المعلّم وواجبه.'],
['poetry','easy','وما نَيْلُ المطالبِ بالتمنِّي','أحمد شوقي','عجزه: «ولكن تُؤخذُ الدنيا غِلابا». من قصيدته «سلوا قلبي».'],
['poetry','easy','على قَدْرِ أهلِ العزمِ تأتي العزائمُ','المتنبي','عجزه: «وتأتي على قدرِ الكرامِ المكارمُ». قالها في مدح سيف الدولة بعد وقعة الحَدَث سنة ٣٤٣هـ.'],
['poetry','easy','كُنْ جميلًا ترَ الوجودَ جميلا','إيليا أبو ماضي','صدره: «أيُّهذا الشاكي وما بك داءٌ». من قصيدته «فلسفة الحياة».'],
['poetry','easy','الخيلُ والليلُ والبيداءُ تعرفني','المتنبي','من قصيدته «واحرَّ قلباه» في عتاب سيف الدولة، ويُروى أول البيت أيضًا: «فالخيل».'],
['poetry','easy','قِفَا نَبْكِ من ذكرى حبيبٍ ومنزلِ','امرؤ القيس','مطلع معلّقته، وأشهر مطالع الشعر العربي القديم.'],
['poetry','easy','السيفُ أصدقُ إنباءً من الكتبِ','أبو تمّام','عجزه: «في حدِّه الحدُّ بين الجِدِّ واللعبِ». مطلع قصيدته في فتح عمّورية.'],
['poetry','easy','الأمُّ مدرسةٌ إذا أعددتَها','حافظ إبراهيم','عجزه: «أعددتَ شعبًا طيِّبَ الأعراقِ».'],
['poetry','easy','أنا البحرُ في أحشائه الدرُّ كامنٌ','حافظ إبراهيم','عجزه: «فهل سألوا الغوّاصَ عن صدفاتي». والمتكلمة في القصيدة هي اللغة العربية نفسها.'],
['poetry','easy','سلامٌ من صَبا بَرَدى أرقُّ','أحمد شوقي','عجزه: «ودمعٌ لا يُكفكَفُ يا دمشقُ». وبردى نهر دمشق، والصَّبا ريح لطيفة.'],
/* الشعر: متوسط */
['poetry','medium','ما كلُّ ما يتمنَّى المرءُ يدركُهُ','المتنبي','عجزه: «تجري الرياحُ بما لا تشتهي السفنُ».'],
['poetry','medium','ويأتيكَ بالأخبارِ مَن لم تُزوِّدِ','طرفة بن العبد','صدره: «ستُبدي لك الأيامُ ما كنتَ جاهلًا». من معلّقته.'],
['poetry','medium','إذا غامرتَ في شرفٍ مَرومِ','المتنبي','عجزه: «فلا تقنعْ بما دونَ النجومِ».'],
['poetry','medium','وإنما الأممُ الأخلاقُ ما بقيتْ','أحمد شوقي','عجزه: «فإن هُمُ ذهبتْ أخلاقُهم ذهبوا».'],
['poetry','medium','أراكَ عصيَّ الدمعِ شيمتُكَ الصبرُ','أبو فراس الحمداني','مطلع قصيدة من أشهر قصائده، والشيمة هي الخُلُق.'],
['poetry','medium','هل غادرَ الشعراءُ من مُتردَّمِ','عنترة بن شداد','مطلع معلّقته، ومعناه: هل ترك الشعراء الأوائل شيئًا لم يقولوه؟'],
['poetry','medium','أضحى التنائي بديلًا من تدانينا','ابن زيدون','مطلع نونيّته في ولّادة بنت المستكفي، وعجزه: «ونابَ عن طيبِ لُقيانا تجافينا».'],
['poetry','medium','لكلِّ شيءٍ إذا ما تمَّ نقصانُ','أبو البقاء الرُّندي','مطلع نونيّته في رثاء الأندلس، وعجزه: «فلا يُغَرَّ بطيبِ العيشِ إنسانُ».'],
['poetry','medium','مَن يَهُنْ يسهلِ الهوانُ عليهِ','المتنبي','عجزه: «ما لجرحٍ بميِّتٍ إيلامُ». وتشيع روايته بزيادة واو في أوله.'],
['poetry','medium','وإذا كانتِ النفوسُ كبارًا','المتنبي','عجزه: «تعبتْ في مُرادِها الأجسامُ».'],
['poetry','medium','يا دارَ عبلةَ بالجِواءِ تكلَّمي','عنترة بن شداد','من معلّقته، وعجزه: «وعِمي صباحًا دارَ عبلةَ واسلمي». والجِواء اسم موضع.'],
/* الشعر: صعب */
['poetry','hard','أنا الذي نظرَ الأعمى إلى أدبي / وأسمعتْ كلماتي مَن به صَمَمُ','المتنبي','من قصيدته «واحرَّ قلباه» في مجلس سيف الدولة.'],
['poetry','hard','نعيبُ زمانَنا والعيبُ فينا / وما لزمانِنا عيبٌ سوانا','يُنسب إلى الإمام الشافعي','ورد في الديوان المنسوب إليه، ويُروى في بعض المصادر لغيره.'],
['poetry','hard','ومَن يكُ ذا فمٍ مُرٍّ مريضٍ / يجدْ مُرًّا به الماءَ الزُّلالا','المتنبي','مثلٌ لمن يذمّ الشيء الجيد لعيب فيه هو. والزلال هو الماء العذب الصافي.'],
['poetry','hard','سئمتُ تكاليفَ الحياةِ ومَن يعشْ / ثمانينَ حولًا لا أبا لكَ يسأمِ','زهير بن أبي سلمى','من معلّقته، والحَوْل هو السنة.'],
['poetry','hard','تعبٌ كلُّها الحياةُ فما أعجبُ / إلا من راغبٍ في ازديادِ','أبو العلاء المعرّي','من داليّته المشهورة التي مطلعها: «غيرُ مُجدٍ في ملّتي واعتقادي».'],
['poetry','hard','دقّاتُ قلبِ المرءِ قائلةٌ له / إنَّ الحياةَ دقائقٌ وثواني','أحمد شوقي','من رثائه للزعيم مصطفى كامل.'],
['poetry','hard','فيا ليتَ الشبابَ يعودُ يومًا / فأخبرَهُ بما فعلَ المشيبُ','أبو العتاهية','هذه رواية الديوان، ويُروى أيضًا: «ألا ليت الشباب».'],
['poetry','hard','إذا أنتَ أكرمتَ الكريمَ ملكتَهُ / وإن أنتَ أكرمتَ اللئيمَ تمرَّدا','المتنبي','من قصيدة في مدح سيف الدولة، وصار البيت مثلًا سائرًا.'],
['poetry','hard','وطني لو شُغلتُ بالخُلدِ عنهُ / نازعتني إليهِ في الخُلدِ نفسي','أحمد شوقي','من سينيّته التي نظمها في منفاه بالأندلس شوقًا إلى مصر.'],
['poetry','hard','ألا كلُّ شيءٍ ما خلا اللهَ باطلُ / وكلُّ نعيمٍ لا محالةَ زائلُ','لَبيد بن ربيعة','من شعراء المعلّقات، أدرك الإسلام وأسلم.'],
['poetry','hard','قالَ السماءُ كئيبةٌ وتجهَّما / قلتُ ابتسمْ يكفي التجهُّمُ في السما','إيليا أبو ماضي','مطلع قصيدته «ابتسم»، والتجهُّم هو العبوس.'],
['poetry','hard','كم منزلٍ في الأرضِ يألفُهُ الفتى / وحنينُهُ أبدًا لأولِ منزلِ','أبو تمّام','يُضرب في الحنين إلى الموطن الأول.'],

/* الأمثال والحكم: سهل */
['proverbs','easy','من جدَّ وجد','مثل عربي سائر','من اجتهد في طلب شيء ناله.'],
['proverbs','easy','الصبرُ مفتاحُ الفرج','مثل عربي قديم','أورده الميداني في «مجمع الأمثال».'],
['proverbs','easy','خيرُ الكلامِ ما قلَّ ودلّ','حكمة عربية سائرة','تُقال في فضل الإيجاز، وهو من أركان البلاغة العربية.'],
['proverbs','easy','لكلِّ مجتهدٍ نصيب','مثل عربي سائر','لا يضيع تعب المجتهد، فله منه حظٌّ وإن قلّ.'],
['proverbs','easy','الجارُ قبلَ الدار','مثل عربي قديم','اسأل عن الجار قبل أن تختار البيت، ويُروى: «الجار ثم الدار».'],
['proverbs','easy','في التأنّي السلامةُ وفي العجلةِ الندامة','مثل عربي سائر','يُضرب في الحثّ على التمهّل قبل القرار.'],
['proverbs','easy','الوقايةُ خيرٌ من العلاج','حكمة سائرة','منع الضرر قبل وقوعه أيسر من إصلاحه بعده.'],
['proverbs','easy','العقلُ السليمُ في الجسمِ السليم','حكمة مترجمة','أصلها عبارة للشاعر الروماني جوفينال، وشاعت في العربية حتى صارت كالمثل.'],
['proverbs','easy','الصديقُ وقتَ الضيق','مثل عربي سائر','تُعرف الصداقة الحقيقية عند الشدّة.'],
['proverbs','easy','القناعةُ كنزٌ لا يفنى','حكمة عربية سائرة','ويرفعها بعض الناس حديثًا نبويًا، ولا تصحّ بهذه النسبة.'],
['proverbs','easy','اليدُ الواحدةُ لا تصفّق','مثل شعبي عربي','يُضرب في الحاجة إلى التعاون.'],
['proverbs','easy','العَوْدُ أحمد','مثل عربي قديم','معناه أن الرجوع إلى الأمر الحسن أفضل من البدء به.'],
/* الأمثال والحكم: متوسط */
['proverbs','medium','الوقتُ كالسيفِ إن لم تقطعْهُ قطعك','حكمة عربية سائرة','يُروى أن الشافعي نقل قريبًا منها عن الصوفية: «الوقت سيف، فإن لم تقطعه قطعك».'],
['proverbs','medium','رُبَّ أخٍ لكَ لم تلدْهُ أمُّك','يُروى للقمان بن عاد','مثل قديم في «مجمع الأمثال» للميداني، يُقال في الصديق الوفي.'],
['proverbs','medium','مصائبُ قومٍ عند قومٍ فوائد','المتنبي','شطر بيت صار مثلًا، وصدره: «بذا قضتِ الأيامُ ما بين أهلها».'],
['proverbs','medium','ما حكَّ جلدَكَ مثلُ ظُفرِك','يُنسب إلى الإمام الشافعي','من الديوان المنسوب إليه، وتمامه: «فتولَّ أنت جميعَ أمرِك».'],
['proverbs','medium','لكلِّ مقامٍ مقال','مثل عربي قديم','لكل موقف كلام يناسبه، وهي قاعدة من قواعد البلاغة.'],
['proverbs','medium','سبقَ السيفُ العَذَل','يُروى لضبّة بن أُدّ','العَذَل هو اللوم، ويُضرب لما فات ولا ينفع فيه العتاب.'],
['proverbs','medium','إنَّ غدًا لناظرِهِ قريب','قُراد بن أجدع','ناظره أي منتظره. قالها في قصة الطائي مع النعمان بن المنذر.'],
['proverbs','medium','رُبَّ رميةٍ من غيرِ رامٍ','مثل عربي قديم','يُضرب لمن أصاب مصادفةً وليس من عادته الإصابة.'],
['proverbs','medium','لكلِّ جوادٍ كبوة','مثل عربي قديم','حتى الفرس الأصيل يتعثّر. ومما يُروى معه: «ولكل عالمٍ هفوة».'],
['proverbs','medium','أنجزَ حرٌّ ما وعد','يُروى للحارث بن عمرو الكندي','يُقال في الحثّ على الوفاء بالوعد.'],
['proverbs','medium','رجعَ بخُفَّي حُنين','مثل عربي قديم','يُضرب لمن عاد من سعيه خائبًا. والخُفّ ما يُلبس في القدم.'],
['proverbs','medium','الحديثُ ذو شجون','يُروى لضبّة بن أُدّ','أي ذو طرق متشعّبة، فالكلام يجرّ بعضه بعضًا.'],
['proverbs','medium','ومن طلبَ العُلا سهرَ الليالي','يُنسب إلى الإمام الشافعي','من الديوان المنسوب إليه، وصدره: «بقدرِ الكدِّ تُكتسبُ المعالي».'],
/* الأمثال والحكم: صعب */
['proverbs','hard','عند الصباحِ يحمدُ القومُ السُّرى','يُروى لخالد بن الوليد','السُّرى هو السير ليلًا، ويُضرب لمن يتحمّل المشقة رجاء الراحة.'],
['proverbs','hard','وافقَ شنٌّ طبقة','مثل عربي قديم','يُضرب لاثنين متوافقين. ومن قصصه أن «شنًّا» رجل ذكي تزوّج «طبقة» فكانت مثله ذكاءً.'],
['proverbs','hard','على أهلِها تجني براقش','مثل عربي قديم','براقش كلبة نبحت فدلّت العدو على قومها. وتشيع روايته: «جنت على نفسها براقش».'],
['proverbs','hard','الصيفَ ضيَّعتِ اللبن','يُروى لعمرو بن عُدَس','يُضرب لمن ضيّع الفرصة ثم طلبها، وتبقى تاؤه مكسورة ولو خوطب به المذكر.'],
['proverbs','hard','تسمعُ بالمُعيديِّ خيرٌ من أن تراه','يُروى للمنذر بن ماء السماء','يُضرب لمن سمعته أحسن من مظهره.'],
['proverbs','hard','إنَّكَ لا تجني من الشوكِ العنب','أكثم بن صيفي','من زرع الشرّ لم يحصد الخير.'],
['proverbs','hard','يداكَ أوكتا وفوكَ نفخ','مثل عربي قديم','يُضرب لمن كان سبب مصيبته. وأوكى القربةَ أي ربط فمها، وفوك أي فمك.'],
['proverbs','hard','قطعتْ جهيزةُ قولَ كلِّ خطيب','مثل عربي قديم','جهيزة امرأة جاءت بخبر أنهى جدال القوم، فيُضرب لمن يحسم الكلام.'],
['proverbs','hard','أعطِ القوسَ باريَها','مثل عربي قديم','أسند العمل إلى من يتقنه. والباري هنا صانع القوس.'],
['proverbs','hard','لا ناقتي في هذا ولا جملي','الحارث بن عُباد','قاله حين اعتزل حرب البسوس، ويشيع بلفظ: «لا ناقة لي ولا جمل».'],
['proverbs','hard','بلغَ السيلُ الزُّبى','مثل عربي قديم','الزُّبية حفرة في مكان عالٍ لصيد الأسد، فإذا بلغها السيل فقد جاوز الحدّ.'],
['proverbs','hard','أسمعُ جعجعةً ولا أرى طِحنًا','مثل عربي قديم','الجعجعة صوت الرحى، والطِّحن هو الدقيق. يُضرب لمن يَعِد ولا يفي.'],
['proverbs','hard','من أشبهَ أباهُ فما ظلم','مثل عربي قديم','أي لم يضع الشَّبه في غير موضعه.'],

/* الأقوال والعبارات: سهل */
['sayings','easy','العلمُ نور','عبارة عربية سائرة','ومما يُقال معها: «والجهل ظلام».'],
['sayings','easy','اللغةُ هويّتُنا','شعار معاصر','من أكثر الشعارات تداولًا في الاحتفاء باللغة العربية.'],
['sayings','easy','اطلبوا العلمَ من المهدِ إلى اللحد','قول سائر لا يُعرف قائله','يظنه كثيرون حديثًا نبويًا، وليس كذلك، ومعناه التعلّم مدى الحياة.'],
['sayings','easy','خيرُ جليسٍ في الزمانِ كتاب','المتنبي','من بيته: «أعزُّ مكانٍ في الدُّنى سرجُ سابحٍ / وخيرُ جليسٍ في الزمانِ كتابُ».'],
['sayings','easy','العربيةُ لغةُ الضاد','عبارة عربية سائرة','سُمّيت بذلك لأن القدماء عدّوا صوت الضاد مما اختصّت به العربية.'],
['sayings','easy','الاتحادُ قوة','شعار سائر','يُقال في فضل التعاون واجتماع الكلمة.'],
['sayings','easy','السكوتُ علامةُ الرضا','عبارة عربية سائرة','تُقال حين يُفهم من الصمت القبول.'],
['sayings','easy','الحاجةُ أمُّ الاختراع','حكمة عالمية مترجمة','وقديمًا قالت العرب في معناها: «الحاجة تفتق الحيلة».'],
['sayings','easy','خيرُ الأمورِ أوسطُها','حكمة عربية قديمة','وردت في كتب الأدب بلفظ: «خير الأمور أوساطها»، وهي في مدح الاعتدال.'],
['sayings','easy','بالعلمِ ترقى الأمم','عبارة تربوية معاصرة','نهضة الشعوب تبدأ من التعلّم.'],
/* الأقوال والعبارات: متوسط */
['sayings','medium','لا يأسَ مع الحياةِ ولا حياةَ مع اليأس','تُنسب إلى مصطفى كامل','زعيم وطني وصحفي مصري، عاش بين ١٨٧٤ و١٩٠٨م.'],
['sayings','medium','من علّمني حرفًا صرتُ له عبدًا','قول سائر','يُنسب إلى علي بن أبي طالب، ولا تثبت النسبة. ومعناه المبالغة في توقير المعلم.'],
['sayings','medium','قيمةُ كلِّ امرئٍ ما يُحسنُه','تُنسب إلى علي بن أبي طالب','أعجب بها الجاحظ في «البيان والتبيين»، ومعناها أن قدر الإنسان بما يتقنه.'],
['sayings','medium','المرءُ مخبوءٌ تحتَ لسانِه','تُنسب إلى علي بن أبي طالب','من «نهج البلاغة»، أي لا يُعرف قدر الإنسان حتى يتكلم.'],
['sayings','medium','الناسُ أعداءُ ما جهلوا','تُنسب إلى علي بن أبي طالب','وردت في «نهج البلاغة» وفي «مجمع الأمثال» للميداني.'],
['sayings','medium','كلّما اتسعتِ الرؤيةُ ضاقتِ العبارة','النِّفَّري','من كتابه «المواقف»، وعاش في القرن الرابع الهجري.'],
['sayings','medium','أنا أفكّرُ إذن أنا موجود','رينيه ديكارت','عبارة مترجمة لفيلسوف فرنسي من القرن السابع عشر.'],
['sayings','medium','العلمُ في الصغرِ كالنقشِ في الحجر','يُروى نحوه عن الحسن البصري','لفظه في «عيون الأخبار»: «طلبُ العلم في الصغر كالنقش في الحجر».'],
['sayings','medium','العدلُ أساسُ المُلك','عبارة عربية سائرة','تُكتب كثيرًا في قاعات المحاكم.'],
['sayings','medium','أعقلُ الناسِ أعذرُهم للناس','يُروى عن عمر بن الخطاب','أورده الميداني في «مجمع الأمثال»، ومعناه التماس العذر للآخرين.'],
['sayings','medium','الإنسانُ مدنيٌّ بالطبع','قول الحكماء','نقله ابن خلدون في «المقدمة»، أي لا يستغني الإنسان عن العيش مع غيره.'],
/* الأقوال والعبارات: صعب */
['sayings','hard','العلمُ يحرسُكَ وأنتَ تحرسُ المال','يُروى عن علي بن أبي طالب','من وصيته لكُمَيل بن زياد في «نهج البلاغة».'],
['sayings','hard','في ظاهرِهِ لا يزيدُ على إخبارٍ عن الأيامِ والدول / وفي باطنِهِ نظرٌ وتحقيق','ابن خلدون','يصف علم التاريخ في مطلع «المقدمة»، وقد اختُصر النص هنا.'],
['sayings','hard','المغلوبُ مولعٌ أبدًا بالاقتداءِ بالغالب','ابن خلدون','عنوان فصل في «المقدمة» عن تقليد الأمم بعضها بعضًا.'],
['sayings','hard','الظلمُ مؤذنٌ بخرابِ العمران','ابن خلدون','من فصول «المقدمة»، ومؤذن أي مُعلِم ومنذر.'],
['sayings','hard','أصواتٌ يعبّرُ بها كلُّ قومٍ عن أغراضِهم','ابن جنّي','تعريفه للغة في كتاب «الخصائص» قبل أكثر من ألف عام.'],
['sayings','hard','الكتابُ هو الجليسُ الذي لا يُطريك / والصديقُ الذي لا يُغريك','الجاحظ','من وصفه للكتاب في «الحيوان»، ويُطريك أي يبالغ في مدحك.'],
['sayings','hard','أحسنُ الكلامِ ما كانَ قليلُهُ يغنيكَ عن كثيرِه','الجاحظ','من كتابه «البيان والتبيين».'],
['sayings','hard','لو كانَ الكلامُ من فضةٍ لكانَ السكوتُ من ذهب','حكمة عربية قديمة','أوردها الجاحظ في «البيان والتبيين».'],
['sayings','hard','لا تستحِ من إعطاءِ القليلِ فإنَّ الحرمانَ أقلُّ منه','تُنسب إلى علي بن أبي طالب','من «نهج البلاغة»، في الحثّ على العطاء ولو بالقليل.'],
['sayings','hard','رأيي صوابٌ يحتملُ الخطأ / ورأيُ غيري خطأٌ يحتملُ الصواب','يُنسب إلى الإمام الشافعي','مشهور في أدب الحوار، ولا يُعرف له مصدر ثابت في كتبه.'],
['sayings','hard','المعاني مطروحةٌ في الطريق','الجاحظ','من «الحيوان»، يقصد أن الفضل في جودة الصياغة، فالمعاني يعرفها الجميع.'],
];

/* ── ٢ محرك إزالة النقاط ─────────────────────────────────────
   لكل حرف منقوط رسمٌ غير منقوط حقيقي في يونيكود. وبعض الحروف
   يتغيّر رسمها بحسب موضعها: النون والياء في أول الكلمة ووسطها سِنّ
   كالباء، وفي آخرها ں وى. والقاف في آخرها ٯ وفي غيره ڡ.         */
const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ​-‏⁠﻿]/g;
const RASM = {
  'ب':'ٮ','ت':'ٮ','ث':'ٮ','پ':'ٮ','ج':'ح','خ':'ح','چ':'ح','ذ':'د','ز':'ر','ژ':'ر',
  'ش':'س','ض':'ص','ظ':'ط','غ':'ع','ف':'ڡ','ڤ':'ڡ','ة':'ه','ی':'ى',
};
const RASM_JOINED = { 'ن':'ٮ', 'ي':'ٮ', 'ی':'ٮ', 'ق':'ڡ' };  // متصل بما بعده
const RASM_FINAL  = { 'ن':'ں', 'ي':'ى', 'ی':'ى', 'ق':'ٯ' };  // آخر الكلمة
const isLetter = c => !!c && /[ؠ-يٮ-ۓ]/.test(c);

const plain = s => s.normalize('NFKC').normalize('NFC').replace(MARKS, '');
const words = s => plain(s).replace(/[^ؠ-يٮ-ۓ٠-٩0-9\s/]/g, ' ').split(/\s+/).filter(Boolean);

function undot(text) {
  return words(text).map(word => [...word].map((c, i, all) => {
    const next = all[i + 1], joined = isLetter(next) && next !== 'ء';
    if (c in RASM_FINAL) return joined ? RASM_JOINED[c] : RASM_FINAL[c];
    return RASM[c] || c;
  }).join('')).join(' ');
}

const makeQuestion = (category, level, text, author, note, id, custom = false) =>
  ({ id, category, level, text, author, note, custom, undotted: undot(text) });
const BUILT_IN = BANK.map(([c, l, t, a, n]) => makeQuestion(c, l, t, a, n, 'b:' + words(t).join(' ')));

/* ── ٣ التحقق من الإجابة ───────────────────────────────────── */
const answerWords = s => words(s.replace(/\//g, ' '));
const loosen = w => w.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة$/, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '');
// exact: مطابقة تامة، spelling: الكلمات نفسها مع فرق في الهمزة أو التاء المربوطة، other: يحتاج إلى تحكيم
function compare(typed, original) {
  const a = answerWords(typed), b = answerWords(original);
  if (!a.length) return 'empty';
  if (a.join(' ') === b.join(' ')) return 'exact';
  if (a.map(loosen).join(' ') === b.map(loosen).join(' ')) return 'spelling';
  return 'other';
}
// أي كلمات الإجابة وقعت في موضعها الصحيح (أطول تسلسل مشترك)
function matchedWords(typed, original) {
  const a = answerWords(typed), x = a.map(loosen), y = answerWords(original).map(loosen);
  const t = Array.from({ length: x.length + 1 }, () => Array(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--)
    t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const hit = Array(x.length).fill(false);
  for (let i = 0, j = 0; i < x.length && j < y.length;) {
    if (x[i] === y[j]) { hit[i] = true; i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
  }
  return a.map((w, i) => ({ w, ok: hit[i] }));
}

/* ── أدوات صغيرة ───────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const num = n => Number(n).toLocaleString('ar-EG', { useGrouping: false });
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter(k => k !== null && k !== undefined && k !== false));
  return el;
}
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const linesOf = text => text.split('/').map(s => s.trim()).filter(Boolean);
const pretty = text => linesOf(text).join(' … ');
let toastTimer;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 4200); }
function confirmBox(text, yes, action) {
  $('cText').textContent = text; $('cYes').textContent = yes;
  $('cYes').onclick = () => { $('dlgConfirm').close(); action(); };
  $('dlgConfirm').showModal();
}

/* ── ٤ الحفظ على الجهاز ────────────────────────────────────── */
// أنماط اللعب: أسئلة متتالية بلا منافس، أو منافسة بين لاعبين، أو بين مجموعتين
const MODES = {
  stream: { label: 'أسئلة متتالية', sides: 1, store: 'solo', names: ['التحدي'], fields: ['الاسم (اختياري)'] },
  players: { label: 'لاعبان', sides: 2, store: 'names', names: ['اللاعب الأول', 'اللاعب الثاني'] },
  teams: { label: 'مجموعتان', sides: 2, store: 'teams', names: ['المجموعة الأولى', 'المجموعة الثانية'] },
};
const STORE = 'khamminha-bila-nuqat';
const DEFAULTS = { mode: 'players', order: 'alternate', names: ['', ''], teams: ['', ''], solo: [''], category: 'mixed', level: 'easy', rounds: 5, seconds: 30, lenient: true, muted: false, custom: [], removed: [], seen: {}, seenCount: 0 };
const data = { ...structuredClone(DEFAULTS), ...load() };
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(STORE)) || {}, ok = {};
    for (const [k, n] of [['names', 2], ['teams', 2], ['solo', 1]]) if (Array.isArray(d[k]) && d[k].length === n) ok[k] = d[k].map(x => String(x).slice(0, 18));
    if (d.mode in MODES) ok.mode = d.mode;
    if (['alternate', 'block'].includes(d.order)) ok.order = d.order;
    if (d.category in CATEGORIES) ok.category = d.category;
    if (d.level in LEVELS) ok.level = d.level;
    if ([5, 10, 15].includes(d.rounds)) ok.rounds = d.rounds;
    if ([20, 30, 45, 60].includes(d.seconds)) ok.seconds = d.seconds;
    for (const k of ['lenient', 'muted']) if (typeof d[k] === 'boolean') ok[k] = d[k];
    if (Array.isArray(d.custom)) ok.custom = d.custom.filter(q => q && q.text && q.id && q.category in CATEGORIES && q.level in LEVELS);
    if (Array.isArray(d.removed)) ok.removed = d.removed;
    if (d.seen && typeof d.seen === 'object') { ok.seen = d.seen; ok.seenCount = Number(d.seenCount) || 0; }
    return ok;
  } catch { return {}; }
}
let warned = false;
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(data)); }
  catch { if (!warned) { warned = true; toast('تعذّر الحفظ على هذا الجهاز، وستبقى التعديلات إلى أن تُغلق الصفحة.'); } }
}
const currentMode = () => MODES[game ? game.mode : data.mode];
const sideList = () => [0, 1].slice(0, currentMode().sides);
const typedName = i => data[currentMode().store][i].trim();
const playerName = i => typedName(i) || currentMode().names[i];
const fieldName = i => (currentMode().fields || currentMode().names)[i];
const customQuestions = () => data.custom.map(q => makeQuestion(q.category, q.level, q.text, q.author, q.note, q.id, true));
const activeQuestions = () => [...customQuestions(), ...BUILT_IN.filter(q => !data.removed.includes(q.id))];

/* ── ٥ الصوت ──────────────────────────────────────────────── */
let audio;
function tone(freq, at = 0, len = .18, type = 'sine', vol = .16) {
  if (data.muted) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + .02);
  } catch { /* المتصفح لا يدعم الصوت */ }
}
const SOUND = {
  open: () => [294, 440].forEach((f, i) => tone(f, i * .09, .35, 'triangle')),
  tick: () => tone(880, 0, .07, 'square', .05),
  right: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .4, 'triangle')),
  wrong: () => [233, 185].forEach((f, i) => tone(f, i * .17, .35, 'triangle')),
  time: () => [440, 440, 330].forEach((f, i) => tone(f, i * .16, .22, 'triangle')),
  win: () => [392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .14, .6, 'triangle')),
};

/* ── رسم العبارة ───────────────────────────────────────────── */
// قبل الكشف لا تدخل العبارة الأصلية إلى الصفحة أبدًا، بل رسمها فقط
function renderPhrase(box, question, revealed) {
  const originals = revealed ? linesOf(plain(question.text)).map(words) : null;
  box.replaceChildren(...linesOf(question.undotted).map((line, li) =>
    h('span', { class: 'line' }, line.split(' ').flatMap((w, wi) => [
      wordEl(w, originals && originals[li][wi], li * 5 + wi), ' ',
    ]))));
  box.classList.toggle('back', revealed); box.classList.toggle('in', !revealed);
}
// عند الكشف تُكتب الكلمة مرتين: بخط الرسم الخالي من النقاط فوق الكلمة نفسها بنقاطها الذهبية
function wordEl(rasm, dotted, order = 0) {
  const el = h('span', { class: 'w' }, h('span', { class: 'rasm', 'aria-hidden': dotted ? 'true' : undefined }, dotted || rasm));
  if (dotted) el.prepend(h('span', { class: 'dots' }, dotted));
  el.style.isolation = 'isolate'; el.style.animationDelay = order * 60 + 'ms';
  return el;
}
// أكبر حجم خط تتسع له البطاقة دون كسر الشطر إن أمكن
function fitPhrase() {
  const box = $('phrase');
  if (!box.querySelector('.w') || !box.clientWidth) return;
  const fits = (size, wrap) => {
    box.style.fontSize = size + 'px'; box.style.whiteSpace = wrap ? 'normal' : 'nowrap';
    const r = box.getBoundingClientRect();
    let height = 0, width = 0;
    for (const l of box.children) { height += l.offsetHeight; width = Math.max(width, l.scrollWidth); }
    return height <= r.height && width <= r.width + 1 && [...box.querySelectorAll('.w')].every(w => { const b = w.getBoundingClientRect(); return b.left >= r.left - 1 && b.right <= r.right + 1; });
  };
  const best = wrap => { let lo = 14, hi = 190; while (hi - lo > 1) { const mid = (lo + hi) >> 1; fits(mid, wrap) ? lo = mid : hi = mid; } return lo; };
  const one = best(false), many = best(true);
  const wrap = many > one * 1.25;
  fits(wrap ? many : one, wrap);
}

/* ── ٦ سير اللعبة ──────────────────────────────────────────── */
let game = null;   // { mode, order, turns, who, at, phase, log, adjust, rounds }
let clock = { left: 0, end: 0, raf: 0, lastTick: 0, running: false };
const turn = () => game.turns[game.at];
const asker = () => game.who[game.at];
// عدد الإجابات الصحيحة المتصلة حتى الآن
const streak = () => { let n = 0; for (let i = game.log.length - 1; i >= 0; i--) { if (game.log[i].status === 'pending') continue; if (game.log[i].status !== 'correct') break; n++; } return n; };
const scoreOf = p => game.log.reduce((s, e) => s + (e && e.player === p && e.status === 'correct' ? 10 : 0), 0) + game.adjust[p];
const countOf = (p, status) => game.log.filter(e => e.player === p && e.status === status).length;

// يأخذ المتنافسان في كل جولة عبارتين من التصنيف نفسه، والأولوية للمستوى المختار ثم لما لم يُعرض من قبل
function drawQuestions() {
  const sides = MODES[data.mode].sides;
  const order = Object.keys(LEVELS), want = order.indexOf(data.level);
  const cats = data.category === 'mixed' ? shuffle(Object.keys(CATEGORIES)) : [data.category];
  const far = q => Math.abs(order.indexOf(q.level) - want);
  const queues = {};
  for (const c of cats) queues[c] = shuffle(activeQuestions().filter(q => q.category === c))
    .sort((a, b) => far(a) - far(b) || (data.seen[a.id] || 0) - (data.seen[b.id] || 0));
  const picked = [];
  for (let r = 0; r < data.rounds; r++) {
    const turnOrder = cats.map((_, i) => cats[(r + i) % cats.length]).filter(c => queues[c].length >= sides);
    if (!turnOrder.length) break;
    const c = turnOrder.reduce((best, x) => far(queues[x][sides - 1]) < far(queues[best][sides - 1]) ? x : best);
    picked.push(...shuffle(queues[c].splice(0, sides)));
  }
  const rest = cats.flatMap(c => queues[c]);
  while (picked.length < data.rounds * sides && rest.length >= sides) picked.push(...rest.splice(0, sides));
  return { picked, mixedLevels: picked.some(q => far(q) > 0) };
}

function startGame() {
  const { picked, mixedLevels } = drawQuestions();
  const { sides } = MODES[data.mode];
  if (picked.length < sides) { toast('لا توجد عبارات كافية في هذا التصنيف. أضف عبارات من لوحة التحكم.'); return; }
  stopGold(); stopClock(); $('toast').classList.remove('show');
  // بالتناوب: عبارة لكل طرف. متتالية: يجيب الطرف الأول عن كل عباراته ثم الثاني
  let order = picked.map((question, i) => ({ question, side: i % sides }));
  if (sides === 2 && data.order === 'block') order = [0, 1].flatMap(s => order.filter(t => t.side === s));
  game = { mode: data.mode, order: sides === 1 ? 'block' : data.order, turns: order.map(t => t.question), who: order.map(t => t.side), at: 0, phase: 'ready', log: [], adjust: [0, 0], rounds: picked.length / sides };
  document.body.dataset.sides = sides;
  show('game'); drawBoard(); ready();
  if (game.rounds < data.rounds) toast(`العبارات المتاحة أقل من العدد المطلوب، فصار العدد ${num(game.rounds)}.`);
  else if (mixedLevels) toast(`عبارات مستوى «${LEVELS[data.level]}» لا تكفي، فأُكملت من مستوى قريب.`);
}

function show(screen) { document.body.dataset.screen = screen; window.scrollTo(0, 0); }

function drawBoard() {
  if (!game) return;
  const solo = currentMode().sides === 1;
  for (const p of [0, 1]) {
    const box = $('p' + p), s = box.querySelector('.score'), value = num(solo && p ? streak() : scoreOf(p));
    box.querySelector('.pname').textContent = solo && p ? 'صحيحة على التوالي' : playerName(p);
    if (s.textContent && s.textContent !== value) { s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); }
    s.textContent = value;
    box.classList.toggle('active', p === asker());
  }
  $('turnLabel').textContent = game.phase === 'ready' || (solo && !typedName(0)) ? '' : 'الدور عند: ' + playerName(asker());
  $('roundLabel').textContent = `${game.order === 'block' ? 'السؤال' : 'الجولة'} ${num(game.who.slice(0, game.at + 1).filter(s => s === asker()).length)} من ${num(game.rounds)}`;
  $('catLabel').textContent = CATEGORY_TAG[turn().category];
}

function ready() {
  game.phase = 'ready'; $('turnLabel').textContent = '';
  $('folio').classList.remove('good', 'bad');
  clock.left = data.seconds * 1000; drawClock();
  const box = $('phrase');
  box.className = 'phrase'; box.removeAttribute('style');
  const go = h('button', { type: 'button', class: 'btn primary', onclick: play }, currentMode().sides === 1 ? 'ابدأ الأسئلة' : 'ابدأ الدور');
  box.replaceChildren(h('div', { class: 'ready' }, ...(currentMode().sides === 1 && !typedName(0)
    ? [h('strong', {}, 'أسئلة متتالية')] : [h('span', { class: 'who' }, 'الدور عند'), h('strong', {}, playerName(asker()))]), go));
  $('desk').replaceChildren(h('p', { class: 'ask' }, game.order === 'block' ? `عدد الأسئلة ${num(game.rounds)}، ولكل سؤال ${num(data.seconds)} ثانية` : `الوقت ${num(data.seconds)} ثانية من لحظة ظهور العبارة`));
  go.focus({ preventScroll: true });
}

function play() {
  if (!game || game.phase !== 'ready') return;
  game.phase = 'play'; game.paused = false; drawBoard();
  const q = turn();
  data.seen[q.id] = ++data.seenCount; save();
  renderPhrase($('phrase'), q, false);
  const input = h('input', { id: 'answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, enterkeyhint: 'done', maxLength: 200, 'aria-label': 'اكتب العبارة الأصلية', placeholder: 'اكتب العبارة الأصلية هنا' });
  const form = h('form', { class: 'answer', onsubmit: e => { e.preventDefault(); submit(); } }, input, h('button', { class: 'btn primary' }, 'تحقّق'));
  $('desk').replaceChildren(
    h('p', { class: 'ask' }, 'ما العبارة الأصلية؟'), form,
    h('div', { class: 'row' },
      h('button', { type: 'button', class: 'btn', onclick: reveal }, 'كشف الإجابة'),
      h('button', { type: 'button', class: 'btn quiet', id: 'btnPause', onclick: togglePause }, 'إيقاف الوقت'),
      h('button', { type: 'button', class: 'btn quiet', onclick: skip }, 'تخطّي')));
  fitPhrase(); input.focus({ preventScroll: true });
  SOUND.open(); startClock();
}

/* المؤقّت: يُحسب من ساعة الجهاز فلا يتأخر إن انشغل المتصفح */
function startClock() { clock.end = performance.now() + clock.left; clock.running = true; clock.lastTick = 0; clearInterval(clock.raf); clock.raf = setInterval(tick, 100); tick(); }
function stopClock() { if (clock.running) clock.left = Math.max(0, clock.end - performance.now()); clock.running = false; clearInterval(clock.raf); }
function tick() {
  clock.left = Math.max(0, clock.end - performance.now()); drawClock();
  const s = Math.ceil(clock.left / 1000);
  if (s <= 5 && s > 0 && s !== clock.lastTick) { clock.lastTick = s; SOUND.tick(); }
  if (clock.left <= 0) { stopClock(); timeUp(); }
}
function drawClock() {
  $('secs').textContent = num(Math.ceil(clock.left / 1000));
  $('arc').style.strokeDashoffset = 100 - Math.min(100, clock.left / (data.seconds * 10));
  $('dial').classList.toggle('low', clock.running && clock.left <= 5000);
}
function togglePause() {
  if (!game || game.phase !== 'play') return;
  game.paused = !game.paused;
  game.paused ? stopClock() : startClock();
  $('btnPause').textContent = game.paused ? 'متابعة الوقت' : 'إيقاف الوقت';
}

/* نهاية الدور */
function submit() {
  if (game.phase !== 'play') return;
  const typed = $('answer').value, result = compare(typed, turn().text);
  if (result === 'empty') { toast('اكتب الإجابة أولًا، أو اضغط «كشف الإجابة».'); $('answer').focus(); return; }
  const right = result === 'exact' || (result === 'spelling' && data.lenient);
  finish(right ? 'correct' : 'pending', typed, right ? (result === 'exact' ? 'إجابة صحيحة!' : 'إجابة صحيحة، مع فرق إملائي يسير') : 'الإجابة مختلفة، والقرار للتحكيم');
}
function reveal() { if (game.phase === 'play') finish('pending', $('answer').value, 'كُشفت الإجابة، والقرار للتحكيم'); }
function skip() { if (game.phase === 'play') finish('skipped', '', 'تم تخطّي هذه العبارة'); }
function timeUp() {
  if (game.phase !== 'play') return;
  const typed = $('answer').value;
  if (['exact', 'spelling'].includes(compare(typed, turn().text))) return submit();
  SOUND.time();
  finish(typed.trim() ? 'pending' : 'wrong', typed, 'انتهى الوقت!', true);
}
function finish(status, typed, message, quiet) {
  stopClock(); $('dial').classList.remove('low'); $('toast').classList.remove('show');
  game.phase = 'reveal';
  game.log[game.at] = { player: asker(), question: turn(), typed: typed.trim(), status, message };
  renderPhrase($('phrase'), turn(), true);
  drawReveal(); drawBoard(); fitPhrase();
  if (!quiet || status !== 'wrong') effect(status);
}
function effect(status) {
  const f = $('folio'); f.classList.remove('good', 'bad'); void f.offsetWidth;
  if (status === 'correct') { f.classList.add('good'); SOUND.right(); }
  if (status === 'wrong') { f.classList.add('bad'); SOUND.wrong(); }
}
function drawReveal() {
  const e = game.log[game.at], q = e.question, last = game.at === game.turns.length - 1;
  const judged = e.status !== 'pending';
  const verdict = (status, label, cls) => h('button', { type: 'button', class: 'btn ' + cls, 'aria-pressed': String(e.status === status), onclick: () => judge(status) }, label);
  const next = h('button', { type: 'button', class: 'btn primary', id: 'btnNext', disabled: !judged, onclick: nextTurn }, last ? 'عرض النتيجة' : 'التحدي التالي');
  $('desk').replaceChildren(h('div', { class: 'reveal' },
    h('div', {},
      h('p', { class: 'state', role: 'status' }, e.message),
      h('dl', {},
        h('dt', {}, 'العبارة الأصلية:'), h('dd', { class: 'orig' }, pretty(q.text)),
        h('dt', {}, 'القائل:'), h('dd', {}, q.author || 'غير محدد'),
        e.typed && e.status !== 'correct' ? [h('dt', {}, 'الإجابة المكتوبة:'), h('dd', { class: 'hers' }, matchedWords(e.typed, q.text).flatMap(m => [h('span', { class: m.ok ? '' : 'miss' }, m.w), ' ']))] : null)),
    h('div', { class: 'judge' },
      h('p', {}, judged ? 'التحكيم (يمكن تغييره)' : 'التحكيم: هل الإجابة صحيحة؟'),
      h('div', { class: 'pair' }, verdict('correct', 'صحيحة', 'yes'), verdict('wrong', 'غير صحيحة', 'no')), next),
    q.note ? h('p', { class: 'note' }, q.note) : null));
  if (judged) next.focus({ preventScroll: true });
}
function judge(status) {
  const e = game.log[game.at];
  if (game.phase !== 'reveal' || e.status === status) return;
  e.status = status; e.message = status === 'correct' ? 'إجابة صحيحة!' : 'إجابة غير صحيحة';
  drawReveal(); drawBoard(); effect(status); fitPhrase();
}
function nextTurn() {
  if (!game || game.phase !== 'reveal' || game.log[game.at].status === 'pending') return;
  if (game.at === game.turns.length - 1) return endGame();
  const before = asker();
  game.at++; drawBoard(); ready();
  if (asker() === before) play();   // الأسئلة المتتالية لا تتوقف بين عبارة وأخرى
}

/* ── ٧ النتائج ─────────────────────────────────────────────── */
function endGame() {
  stopClock(); game.phase = 'done'; game.log = game.log.filter(e => e && e.status !== 'pending');
  const solo = currentMode().sides === 1;
  const s = [scoreOf(0), scoreOf(1)], tie = !solo && s[0] === s[1], win = solo || s[0] > s[1] ? 0 : 1;
  $('winner').textContent = solo ? typedName(0) || (countOf(0, 'correct') * 2 >= game.turns.length ? 'أحسنتم!' : 'محاولة جيدة!') : tie ? `${playerName(0)} و${playerName(1)}` : playerName(win);
  $('verdict').textContent = solo ? `الإجابات الصحيحة: ${num(countOf(0, 'correct'))} من ${num(game.turns.length)}` : tie ? (game.mode === 'teams' ? 'تعادل رائع! المجموعتان تستحقان لقب أبطال الضاد.' : 'تعادل رائع! كلاكما يستحق لقب بطل الضاد.') : 'مبارك الفوز بتحدي خمنها بلا نقط!';
  $('finals').replaceChildren(...sideList().map(p => h('div', { class: 'final' + (!tie && p === win ? ' won' : '') },
    h('h3', {}, playerName(p)), h('div', { class: 'sum' }, num(s[p])), h('p', { class: 'unit' }, 'مجموع النقاط'),
    h('ul', {},
      h('li', {}, `إجابات صحيحة: ${num(countOf(p, 'correct'))}`),
      h('li', {}, `إجابات خاطئة: ${num(countOf(p, 'wrong'))}`),
      countOf(p, 'skipped') ? h('li', {}, `تخطّي: ${num(countOf(p, 'skipped'))}`) : null))));
  show('results'); SOUND.win(); startGold(); $('btnReplay').focus({ preventScroll: true });
}
function drawAnswers() {
  const label = { correct: 'صحيحة', wrong: 'غير صحيحة', skipped: 'تخطّي' };
  $('answersPane').replaceChildren(game.log.length ? h('ul', { class: 'list' }, game.log.map(e => h('li', {},
    h('div', {}, h('div', { class: 'q' }, pretty(e.question.text)), h('div', { class: 'u' }, pretty(e.question.undotted)),
      h('div', { class: 'm' }, `${e.question.author || 'غير محدد'} ${currentMode().sides === 2 || typedName(0) ? ' · ' + playerName(e.player) : ''}${e.typed ? ` · الإجابة المكتوبة: ${e.typed}` : ''}`)),
    h('span', { class: 'st ' + e.status }, label[e.status])))) : h('p', {}, 'انتهى التحدي قبل الإجابة عن أي عبارة.'));
}

/* احتفال: نقاط الحروف الذهبية تعود من السماء */
let goldRaf = 0;
function startGold() {
  stopGold();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('gold'), x = c.getContext('2d'), ratio = Math.min(2, devicePixelRatio || 1);
  const W = c.width = innerWidth * ratio, H = c.height = innerHeight * ratio, t0 = performance.now();
  const dots = Array.from({ length: 170 }, () => ({ x: Math.random() * W, y: -Math.random() * H * 1.3, r: (4 + Math.random() * 8) * ratio, v: (110 + Math.random() * 170) * ratio, s: Math.random() * 6, n: 1 + Math.floor(Math.random() * 3), c: ['#D1A64B', '#F0D48B', '#F5EEDC', '#A87C28'][Math.floor(Math.random() * 4)] }));
  let before = t0;
  (function frame(now) {
    const dt = Math.min(.05, (now - before) / 1000), age = (now - t0) / 1000; before = now;
    x.clearRect(0, 0, W, H); x.globalAlpha = Math.max(0, Math.min(1, 9 - age));
    for (const d of dots) {
      d.y += d.v * dt; if (d.y > H + 40 && age < 6) d.y = -30;
      x.fillStyle = d.c;
      for (let i = 0; i < d.n; i++) {       // نقطة أو نقطتان أو ثلاث كما في الحروف
        const px = d.x + Math.sin(age * 1.6 + d.s) * 26 * ratio + (i === 2 ? d.r * 1.15 : i * d.r * 2.3), py = d.y - (i === 2 ? d.r * 1.5 : 0);
        const sq = Math.abs(Math.cos(age * 2.4 + d.s)) * .6 + .4;
        x.beginPath(); x.moveTo(px, py - d.r); x.lineTo(px + d.r * sq, py); x.lineTo(px, py + d.r); x.lineTo(px - d.r * sq, py); x.fill();
      }
    }
    if (age < 9) goldRaf = requestAnimationFrame(frame); else stopGold();
  })(t0);
}
function stopGold() { cancelAnimationFrame(goldRaf); const c = $('gold'); c.getContext('2d').clearRect(0, 0, c.width, c.height); }

/* ── ٨ الترحيب ولوحة التحكم ───────────────────────────────── */
const CHOICES = {
  mode: Object.entries(MODES).map(([k, m]) => [k, m.label]),
  order: [['alternate', 'بالتناوب'], ['block', 'متتالية لكل طرف']],
  category: [['mixed', 'منوّعة'], ['poetry', 'شعر'], ['proverbs', 'أمثال وحكم'], ['sayings', 'أقوال شهيرة']],
  level: Object.entries(LEVELS),
  rounds: [5, 10, 15].map(n => [n, num(n)]),
  seconds: [20, 30, 45, 60].map(n => [n, `${num(n)} ثانية`]),
};
let segId = 0;
function segment(key) {
  const name = 'seg' + ++segId;
  return CHOICES[key].map(([value, label]) => h('label', {}, h('input', { type: 'radio', name, value, checked: data[key] === value, onchange: () => { data[key] = value; save(); if (key === 'seconds' && game && game.phase === 'ready') ready(); if (key === 'mode' || key === 'order') modeChanged(key); } }), h('span', {}, label)));
}
const segField = (key, legend) => h('fieldset', { class: 'seg', 'data-key': key }, h('legend', {}, legend), h('div', {}, segment(key)));
const roundsLegend = () => data.mode === 'stream' ? 'عدد الأسئلة' : data.order === 'block' ? 'أسئلة كل طرف' : 'عدد الجولات';
const modeHint = () => ({ stream: 'تظهر الأسئلة واحدًا بعد الآخر بلا منافس، والإجابة الصحيحة بعشر نقاط.' })[data.mode]
  || (data.order === 'block' ? 'يجيب الطرف الأول عن أسئلته كلها ثم الثاني، والإجابة الصحيحة بعشر نقاط.' : 'في كل جولة عبارة لكل طرف، والإجابة الصحيحة بعشر نقاط.');
function drawModeFields() {
  sideList().forEach(i => { $('name' + i).value = data[currentMode().store][i]; $('name' + i).previousElementSibling.textContent = fieldName(i); });
  const solo = currentMode().sides === 1;
  $('name1').parentElement.hidden = solo; $('names').classList.toggle('one', solo);
  $('orderField').hidden = solo; $('roundsLegend').textContent = roundsLegend(); $('modeHint').textContent = modeHint();
}
function modeChanged(key) {
  if (!game) drawModeFields();
  if ($('dlgTeacher').open) { drawPane(); $('pane').querySelector(`[data-key=${key}] :checked`).focus(); }
}
function drawSetup() {
  document.querySelectorAll('[data-seg]').forEach(el => el.replaceChildren(...segment(el.dataset.seg)));
  drawModeFields();
}
function setName(i, value) { data[currentMode().store][i] = value; save(); if (game) { drawBoard(); if (game.phase === 'ready') ready(); } }
function goHome() { stopClock(); stopGold(); game = null; drawSetup(); show('welcome'); }

let tab = 'settings', resumeAfter = false;
function openTeacher(which) {
  if ($('dlgTeacher').open) return;
  tab = which || (game && game.phase !== 'done' ? 'match' : 'settings');
  resumeAfter = !!game && game.phase === 'play' && !game.paused;
  if (resumeAfter) togglePause();
  drawPane(); $('dlgTeacher').showModal();
}
function drawPane() {
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $('pane').replaceChildren(...PANES[tab]()); $('pane').scrollTop = 0;
}
const closeTeacher = () => $('dlgTeacher').close();

const PANES = {
  match() {
    if (!game) return [h('p', {}, 'لم يبدأ التحدي بعد. يمكن تعديل النقاط وإعادة التحدي من هنا أثناء اللعب.')];
    const over = game.phase === 'done';
    const row = p => {
      const out = h('output', {}, num(scoreOf(p)));
      const add = n => h('button', { type: 'button', 'aria-label': `${n > 0 ? 'إضافة' : 'خصم'} ${num(Math.abs(n))} لـ${playerName(p)}`, onclick: () => {
        const before = scoreOf(p); game.adjust[p] += Math.max(n, -before);
        out.textContent = num(scoreOf(p)); if (over) endGame(); else drawBoard();
      } }, (n > 0 ? '+' : '−') + num(Math.abs(n)));
      return h('div', { class: 'adjust' }, h('b', {}, playerName(p)), add(-10), add(-5), out, add(5), add(10));
    };
    return [h('h3', {}, 'تعديل النقاط'), ...sideList().map(row), h('h3', {}, 'التحكم في التحدي'),
      h('div', { class: 'row', style: 'justify-content:start' },
        h('button', { type: 'button', class: 'btn primary', onclick: () => confirmBox('ستبدأ المباراة من جديد وتُصفَّر النقاط. هل نبدأ؟', 'إعادة اللعبة', () => { resumeAfter = false; closeTeacher(); startGame(); }) }, 'إعادة اللعبة'),
        over ? null : h('button', { type: 'button', class: 'btn', onclick: () => confirmBox('سينتهي التحدي الآن وتظهر النتيجة الحالية.', 'إنهاء التحدي', () => { resumeAfter = false; closeTeacher(); endGame(); }) }, 'إنهاء وعرض النتيجة'),
        h('button', { type: 'button', class: 'btn', onclick: () => confirmBox('ستظهر شاشة البداية وتُفقد نقاط هذه المباراة.', 'العودة إلى البداية', () => { resumeAfter = false; closeTeacher(); goHome(); }) }, 'شاشة البداية'))];
  },
  settings() {
    const name = i => h('label', { class: 'field' }, h('span', {}, fieldName(i)), h('input', { maxLength: 18, value: data[currentMode().store][i], placeholder: 'اكتب الاسم', oninput: e => setName(i, e.target.value) }));
    return [segField('mode', 'نمط اللعب'), h('div', { class: 'grid2' }, sideList().map(name)),
      segField('category', 'نوع العبارات'), segField('level', 'مستوى الصعوبة'), segField('rounds', roundsLegend()), MODES[data.mode].sides === 2 ? segField('order', 'ترتيب الأسئلة') : '', segField('seconds', 'وقت الإجابة'),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: data.lenient, onchange: e => { data.lenient = e.target.checked; save(); } }), h('span', {}, 'قبول الفروق الإملائية اليسيرة تلقائيًا، مثل الهمزة والتاء المربوطة والألف المقصورة')),
      h('p', { class: 'hint' }, game && game.phase !== 'done' ? 'تتغير الأسماء فورًا، ويتغير الوقت من الدور التالي. أما النمط والنوع والمستوى والعدد والترتيب فتُطبَّق على التحدي القادم.' : 'تُحفظ الإعدادات على هذا الجهاز تلقائيًا.')];
  },
  bank() {
    const text = h('textarea', { maxLength: 160, required: true, placeholder: 'للبيت الكامل ضع / بين الشطرين' });
    const author = h('input', { maxLength: 60 }), note = h('input', { maxLength: 200 });
    const pick = (list, value) => h('select', {}, Object.entries(list).map(([v, l]) => h('option', { value: v, selected: v === value }, l)));
    const category = pick(CATEGORIES, 'poetry'), level = pick(LEVELS, 'medium');
    const preview = h('div', { class: 'preview', 'aria-live': 'polite' });
    text.addEventListener('input', () => { preview.textContent = pretty(undot(text.value)); });
    const form = h('form', { class: 'pane', style: 'padding:0;overflow:visible', onsubmit: e => {
      e.preventDefault();
      const clean = linesOf(text.value.replace(/\s+/g, ' ')).join(' / '), key = answerWords(clean).join(' ');
      if (answerWords(clean).length < 2) return toast('اكتب عبارة عربية من كلمتين على الأقل.');
      if (undot(clean) === words(clean).join(' ')) return toast('هذه العبارة بلا حروف منقوطة، فلن يكون فيها تحدٍّ.');
      if (activeQuestions().some(q => answerWords(q.text).join(' ') === key)) return toast('هذه العبارة موجودة من قبل.');
      data.custom.unshift({ id: 'c:' + Date.now() + Math.random().toString(36).slice(2, 6), category: category.value, level: level.value, text: clean, author: author.value.trim(), note: note.value.trim() });
      save(); drawPane(); toast('أُضيفت العبارة، وستظهر في التحدي القادم.');
    } },
      h('h3', {}, 'إضافة عبارة جديدة'),
      h('label', { class: 'field' }, h('span', {}, 'العبارة الأصلية بنقاطها'), text),
      h('div', { class: 'field' }, h('span', {}, 'كما ستظهر في اللعبة'), preview),
      h('div', { class: 'grid2' },
        h('label', { class: 'field' }, h('span', {}, 'التصنيف'), category), h('label', { class: 'field' }, h('span', {}, 'المستوى'), level),
        h('label', { class: 'field' }, h('span', {}, 'القائل أو المصدر (اختياري)'), author), h('label', { class: 'field' }, h('span', {}, 'شرح قصير (اختياري)'), note)),
      h('button', { class: 'btn primary', style: 'justify-self:start' }, 'إضافة العبارة'));

    const list = h('ul', { class: 'list' }), count = h('h3', {});
    const search = h('input', { type: 'search', placeholder: 'ابحث بكلمة أو باسم القائل', 'aria-label': 'البحث في العبارات', oninput: () => fill() });
    const restore = h('button', { type: 'button', class: 'btn', onclick: () => { data.removed = []; save(); fill(); toast('عادت العبارات المحذوفة.'); } }, 'استعادة العبارات المحذوفة');
    const fill = () => {
      const all = activeQuestions(), key = loosen(plain(search.value).trim());
      const shown = all.filter(q => !key || loosen(answerWords(q.text).join(' ') + ' ' + plain(q.author || '')).includes(key));
      count.textContent = `العبارات المتاحة: ${num(all.length)}`; restore.hidden = !data.removed.length;
      list.replaceChildren(...shown.map(q => h('li', {},
        h('div', {}, h('div', { class: 'q' }, pretty(q.text)), h('div', { class: 'u' }, pretty(q.undotted)),
          h('div', { class: 'm' }, [CATEGORY_TAG[q.category], LEVELS[q.level], q.author, q.custom ? 'عبارة مضافة' : ''].filter(Boolean).join(' · '))),
        h('button', { type: 'button', class: 'del', 'aria-label': 'حذف: ' + pretty(q.text), onclick: () => {
          const drop = () => { if (q.custom) data.custom = data.custom.filter(x => x.id !== q.id); else data.removed.push(q.id); save(); fill(); };
          q.custom ? confirmBox('ستُحذف هذه العبارة المضافة نهائيًا.', 'حذف العبارة', drop) : drop();
        } }, 'حذف'))));
      if (!shown.length) list.append(h('li', {}, 'لا توجد عبارات مطابقة.'));
    };
    fill();
    return [form, count, h('div', { class: 'field' }, search), h('div', {}, restore), list];
  },
  help: () => [
    h('h3', {}, 'أنماط اللعب'),
    h('ul', { class: 'rules' }, ['أسئلة متتالية: تظهر الأسئلة واحدًا بعد الآخر لشخص واحد أو للصف كله، مع عدّاد للإجابات الصحيحة على التوالي.', 'لاعبان أو مجموعتان: منافسة على النقاط، إما بالتناوب سؤالًا بسؤال، أو يجيب كل طرف عن أسئلته متتالية.'].map(t => h('li', {}, t))),
    h('h3', {}, 'طريقة اللعب'),
    h('ol', { class: 'rules' }, ['اضغط «ابدأ الدور» فتظهر بلا نقاط ويبدأ الوقت.', 'اكتب العبارة الأصلية واضغط «تحقّق»، أو قلها بصوتك ثم يُضغط «كشف الإجابة».', 'تُقبل الإجابة المطابقة تلقائيًا. وإن اختلفت فالقرار للتحكيم، فقد تحتمل العبارة أكثر من قراءة.', 'الإجابة الصحيحة بعشر نقاط، والخاطئة والتخطّي بلا نقاط، ثم ينتقل الدور.'].map(t => h('li', {}, t))),
    h('h3', {}, 'اختصارات لوحة المفاتيح'),
    h('div', { class: 'keys' }, [['Enter', 'كشف العبارة، أو إرسال الإجابة، أو التحدي التالي'], ['1', 'الحكم بأن الإجابة صحيحة'], ['2', 'الحكم بأنها غير صحيحة'], ['R', 'كشف الإجابة'], ['S', 'تخطّي'], ['P', 'إيقاف الوقت ومتابعته'], ['T', 'لوحة التحكم'], ['M', 'كتم الصوت'], ['F', 'ملء الشاشة']].flatMap(([k, t]) => [h('kbd', { dir: 'ltr' }, k), h('span', {}, t)])),
    h('p', { class: 'hint' }, 'تعمل اختصارات الحروف والأرقام خارج خانة الكتابة، ومهما كانت لغة لوحة المفاتيح. للخروج من خانة الكتابة اضغط Tab.')],
};

/* ── الأزرار ولوحة المفاتيح ────────────────────────────────── */
function setMute(m) { data.muted = m; save(); drawMute(); if (!m) SOUND.open(); }
function drawMute() { const b = $('btnMute'); b.setAttribute('aria-pressed', String(data.muted)); b.setAttribute('aria-label', data.muted ? 'تشغيل الصوت' : 'كتم الصوت'); b.title = (data.muted ? 'تشغيل الصوت' : 'كتم الصوت') + ' (M)'; }
function toggleFull() {
  const d = document, el = d.documentElement;
  if (d.fullscreenElement || d.webkitFullscreenElement) return (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  const ask = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!ask) return toast('هذا المتصفح لا يدعم ملء الشاشة.');
  Promise.resolve(ask.call(el)).catch(() => toast('تعذّر ملء الشاشة في هذا المتصفح.'));
}
$('btnTeacher').onclick = () => openTeacher();
$('btnMute').onclick = () => setMute(!data.muted);
$('btnFull').onclick = toggleFull;
$('setupForm').onsubmit = e => { e.preventDefault(); startGame(); };
[0, 1].forEach(i => $('name' + i).addEventListener('input', e => setName(i, e.target.value)));
$('btnReplay').onclick = startGame;
$('btnNew').onclick = goHome;
$('btnAnswers').onclick = () => { drawAnswers(); $('dlgAnswers').showModal(); };
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; drawPane(); });
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('dlgTeacher').addEventListener('close', () => {
  if (!game) drawSetup();
  if (resumeAfter && game && game.phase === 'play' && game.paused) togglePause();
  resumeAfter = false;
});
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'radio') return;
  const phase = game && game.phase;
  const act = {
    KeyM: () => setMute(!data.muted), KeyF: toggleFull, KeyT: () => openTeacher(),
    KeyR: phase === 'play' && reveal, KeyS: phase === 'play' && skip, KeyP: phase === 'play' && togglePause,
    Digit1: phase === 'reveal' && (() => judge('correct')), Numpad1: phase === 'reveal' && (() => judge('correct')),
    Digit2: phase === 'reveal' && (() => judge('wrong')), Numpad2: phase === 'reveal' && (() => judge('wrong')),
    Enter: e.target === document.body && (phase === 'ready' ? play : phase === 'reveal' && nextTurn),
  }[e.code];
  if (act) { e.preventDefault(); act(); }
});
new ResizeObserver(() => { if (game && (game.phase === 'play' || game.phase === 'reveal')) fitPhrase(); }).observe($('folio'));
window.addEventListener('beforeunload', e => { if (game && game.phase !== 'done') e.preventDefault(); });

/* العنوان: الحروف بلون العاج، والنقاط والحركات بالذهب */
$('heroTitle').append(...'خَمِّنْهَا بِلا نُقَط'.split(' ').flatMap(w => { const el = wordEl(undot(w), w); el.setAttribute('aria-hidden', 'true'); return [el, ' ']; }));
drawSetup(); drawMute();
