(() => {
  "use strict";
  // A1 teaching reinforcement: explicit, bite-sized explanations and focused retrieval questions.
  const additions = [
    {
      steps: [
        ["تمييز الحروف المتحركة","الحروف a, e, i, o, u, y هي أساس قراءة الكلمات. لا تحفظي اسم الحرف فقط؛ لاحظي صوته داخل الكلمة: ami، livre، école."],
        ["أصوات مركبة شائعة","ou تُسمع قريباً من «و»: vous. أما oi فتُسمع «وا»: moi. وau / eau غالباً صوت «o»: beau."],
        ["الأصوات الأنفية","في bon وblanc وvin يخرج جزء من الصوت من الأنف. استمعي إلى الفرق بين bon وbeau، ولا تحاولي كتابة النطق العربي كأنه مطابق تماماً."],
        ["الحروف الأخيرة","كثير من الحروف الأخيرة لا تُنطق، مثل s في vous وt في petit. توجد استثناءات؛ لذلك نتعلم النطق من الكلمات المسموعة لا من قاعدة واحدة مطلقة."]
      ],
      examples: [["vous","أنتم / حضرتك — ou"],["moi","أنا — oi"],["beau","جميل — eau"],["bon","جيد — صوت أنفي"],["petit","صغير — t الأخيرة صامتة غالباً"]],
      words: [["ou","صوت قريب من و"],["oi","صوت قريب من وا"],["eau","صوت o"],["un son nasal","صوت أنفي"]],
      questions: [
        ["أي كلمة تحتوي على صوت oi؟",["vous","moi","beau"],1],
        ["أي مجموعة تُنطق غالباً مثل o؟",["eau","oi","ou"],0],
        ["في كلمة vous، هل ننطق s الأخيرة عادة؟",["نعم","لا"],1],
        ["أي كلمة تحتوي على صوت أنفي؟",["bon","beau","moi"],0]
      ]
    },
    {
      steps: [
        ["الاسم له جنس نحوي","كل اسم فرنسي مذكر أو مؤنث، حتى الأشياء. احفظي الاسم مع أداته: un livre، une table؛ لا تحفظي livre وحدها."],
        ["أداة غير محددة","un للمذكر المفرد، une للمؤنث المفرد، des للجمع عندما لا نحدد شيئاً بعينه."],
        ["أداة محددة","le للمذكر، la للمؤنث، les للجمع عندما نتحدث عن شيء معروف أو محدد: le livre، la table."],
        ["الحذف الصوتي l’","قبل حرف صوتي أو h صامتة تتحول le أو la إلى l’: l’école، l’amie. الأداة لا تخبرنا وحدها بجنس الاسم هنا؛ احفظي الاسم مع أداة المفرد."]
      ],
      examples: [["un ami / une amie","صديق / صديقة"],["des livres","كتب غير محددة"],["les livres","الكتب المحددة"],["l’école","المدرسة"]],
      words: [["un / une","أداة نكرة للمفرد"],["des","أداة نكرة للجمع"],["le / la","أداة معرفة للمفرد"],["les","أداة معرفة للجمع"],["l’","صيغة مختصرة قبل صوت متحرك"]],
      questions: [
        ["اختاري الأداة: … école",["le","l’","un"],1],
        ["نتحدث عن كتب معروفة: … livres",["des","les","une"],1],
        ["أي عبارة تعني «صديقة»؟",["un amie","une amie","des amie"],1],
        ["لماذا نحفظ un livre معاً؟",["لأن الاسم له جنس نحوي","لأن un فعل","لأن livre صفة"],0]
      ]
    },
    {
      steps: [
        ["الضمائر الستة","je أنا، tu أنت، il هو، elle هي، nous نحن، vous أنتم/حضرتك، ils هم، elles هن. نستخدم vous أيضاً للاحترام."],
        ["تصريف être كاملاً","je suis، tu es، il/elle est، nous sommes، vous êtes، ils/elles sont. هذا فعل غير منتظم؛ احفظيه داخل جمل."],
        ["التعريف بالنفس","Je suis Hiba. تعني أنا هبة. Je suis marocaine تعني أنا مغربية. لا نضع أداة قبل الجنسية بعد être في هذا المثال."],
        ["التمييز بين il وelle","اختاري الضمير وفق الشخص أو الاسم الذي نتحدث عنه. الصفة بعد être تتغير مع المذكر والمؤنث: il est content / elle est contente."]
      ],
      examples: [["Vous êtes ici.","أنتم هنا / حضرتك هنا."],["Ils sont prêts.","هم مستعدون."],["Elles sont étudiantes.","هن طالبات."],["Nous sommes marocaines.","نحن مغربيات."]],
      words: [["vous","أنتم / حضرتك"],["ils","هم (مذكر أو مختلط)"],["elles","هن"],["être","يكون"]],
      questions: [
        ["Vous … ici.",["êtes","sommes","sont"],0],
        ["Elles … contentes.",["est","sont","êtes"],1],
        ["الضمير المناسب لـ «هن» هو:",["ils","elles","il"],1],
        ["Je … marocaine.",["es","est","suis"],2]
      ]
    },
    {
      steps: [
        ["النفي في الحاضر","ضعي ne قبل الفعل وpas بعده: Je parle → Je ne parle pas. في الكلام السريع قد تسقط ne، لكن اكتبي الصيغة الكاملة."],
        ["قبل حرف صوتي","ne تصبح n’ قبل فعل يبدأ بصوت متحرك: Je n’aime pas. لا يتغير مكان pas."],
        ["السؤال بثلاث طرق","يمكن استعمال نبرة السؤال: Tu travailles ? أو Est-ce que tu travailles ? أو الصيغة الرسمية بقلب الفعل لاحقاً. نبدأ الآن بالطريقتين الأوليين."],
        ["كلمات السؤال الأساسية","où أين، quand متى، comment كيف، pourquoi لماذا، qui من، combien كم. ضعيها في بداية السؤال غالباً."]
      ],
      examples: [["Je n’habite pas ici.","أنا لا أسكن هنا."],["Est-ce que tu travailles ?","هل تعملين؟"],["Où habites-tu ?","أين تسكنين؟ — نتعرف إلى الصيغة"]],
      words: [["où","أين"],["quand","متى"],["pourquoi","لماذا"],["combien","كم"],["qui","من"]],
      questions: [
        ["الصيغة الصحيحة للنفي: J’aime le café.",["Je ne aime pas le café.","Je n’aime pas le café.","Je pas aime le café."],1],
        ["أي أداة نستخدم للسؤال عن المكان؟",["quand","où","pourquoi"],1],
        ["Est-ce que tu étudies ? تعني:",["هل تدرسين؟","أين تدرسين؟","لماذا تدرسين؟"],0],
        ["أي كلمة تعني «كم»؟",["qui","combien","comment"],1]
      ]
    },
    {
      steps: [
        ["تصريف avoir","j’ai، tu as، il/elle a، nous avons، vous avez، ils/elles ont. انتبهي إلى اختلاف الجذور؛ لا نضيف نهايات منتظمة."],
        ["العمر بالفرنسية","نقول J’ai vingt ans حرفياً «لدي عشرون سنة»، ولا نقول Je suis vingt ans."],
        ["الملكية","J’ai un livre تعني لدي كتاب. مع النفي: Je n’ai pas de livre. بعد النفي تتحول أداة النكرة غالباً إلى de."],
        ["الأعداد الأولى","تعرفي إلى الأعداد من zéro إلى vingt لتستطيعي ذكر العمر وفهم أرقام بسيطة. قسّمي حفظها إلى مجموعات صغيرة وراجعيها بصوت مسموع."]
      ],
      examples: [["J’ai vingt ans.","عمري عشرون سنة."],["Vous avez un rendez-vous.","لديكم موعد."],["Ils ont deux enfants.","لديهم طفلان."],["Je n’ai pas de sœur.","ليس لدي أخت."]],
      words: [["zéro à dix","من صفر إلى عشرة"],["onze à vingt","من أحد عشر إلى عشرين"],["un rendez-vous","موعد"],["avoir","يملك / لديه"]],
      questions: [
        ["Nous … un cours.",["avons","avez","ont"],0],
        ["Vous … quel âge ?",["as","avez","ont"],1],
        ["كيف نقول «عمري 20 سنة»؟",["Je suis 20 ans.","J’ai 20 ans.","Je fais 20 ans."],1],
        ["بعد نفي الملكية نقول غالباً:",["pas de","pas un de","ne des"],0]
      ]
    },
    {
      steps: [
        ["كيف نصرف فعل -ER؟","نحذف -ER من المصدر ثم نضيف: e، es، e، ons، ez، ent. مثال parler: parl- ثم parle، parles، parle، parlons، parlez، parlent."],
        ["طابقي النهاية مع الضمير","je parle، tu parles، elle parle، nous parlons، vous parlez، ils parlent. انتبهي: je وtu وil/elle وils/elles تتشابه أصوات نهاياتها غالباً."],
        ["النهاية -ent صامتة","في parlent لا ننطق ent؛ لذلك قد تتشابه parle وparles وparlent في الصوت، ويكشف الضمير من يقوم بالفعل."],
        ["أفعال مفيدة","étudier يدرس، travailler يعمل، habiter يسكن، aimer يحب. طبقي نمط التصريف على فعل واحد كل مرة."]
      ],
      examples: [["Vous travaillez ici.","أنتم تعملون هنا."],["Nous habitons au Maroc.","نسكن في المغرب."],["Elles étudient le français.","هن يدرسن الفرنسية."]],
      words: [["une terminaison","نهاية تصريف"],["le radical","جذر الفعل"],["parler","يتحدث"],["étudier","يدرس"]],
      questions: [
        ["Ils … français. (parler)",["parle","parlent","parlez"],1],
        ["Vous … au Maroc. (habiter)",["habitez","habitons","habitent"],0],
        ["ما الذي نحذفه قبل إضافة النهايات؟",["-ER","الضمير","كل حروف الفعل"],0],
        ["هل ننطق -ent في parlent عادة؟",["نعم","لا"],1]
      ]
    },
    {
      steps: [
        ["التوافق في الجنس","إذا كان الاسم مذكراً نستخدم الصيغة المذكرة، وإذا كان مؤنثاً نضيف e غالباً: un étudiant sérieux / une étudiante sérieuse."],
        ["التوافق في العدد","في الجمع نضيف s غالباً: petit → petits، petite → petites. لا يُنطق s النهائية غالباً."],
        ["مكان الصفة","تأتي صفات كثيرة بعد الاسم: une voiture rouge. وبعض الصفات الشائعة تأتي قبله: un petit livre. احفظي المثال مع الصفة."],
        ["لا تعممي بلا انتباه","توجد صفات غير منتظمة مثل beau / belle وnouveau / nouvelle. نتعلم الشائع منها في سياق، ولا نفترض أن كل الصفات تتبع قاعدة واحدة."]
      ],
      examples: [["un étudiant sérieux","طالب جاد"],["une étudiante sérieuse","طالبة جادة"],["des petites maisons","منازل صغيرة"],["une voiture rouge","سيارة حمراء"]],
      words: [["sérieux / sérieuse","جاد / جادة"],["rouge","أحمر / حمراء"],["nouveau / nouvelle","جديد / جديدة"],["beau / belle","جميل / جميلة"]],
      questions: [
        ["Une étudiante …",["sérieux","sérieuse","sérieuses"],1],
        ["Des livres …",["intéressant","intéressants","intéressante"],1],
        ["في الجمع نضيف غالباً:",["s","e فقط","ons"],0],
        ["أي عبارة صحيحة؟",["une voiture rouge","un voiture rouge","une rouge voiture"],0]
      ]
    },
    {
      steps: [
        ["الفرق بين il y a وêtre","il y a تعني يوجد/هناك: Il y a un livre. أما être فتحدد مكان شيء معروف: Le livre est sur la table."],
        ["حروف المكان","dans داخل، sur فوق، sous تحت، devant أمام، derrière خلف، à côté de بجانب، près de بالقرب من."],
        ["أداة المكان à","نقول à Paris لمدينة، au Maroc لبلد مذكر، en France لبلد مؤنث. احفظي هذه التراكيب الشائعة كوحدات."],
        ["صفي مكاناً من حولك","ابدئي بتركيب واحد: Il y a… ثم أضيفي أين يوجد الشيء: sur la table / dans le sac."]
      ],
      examples: [["Il y a deux chaises.","يوجد كرسيان."],["Le téléphone est dans le sac.","الهاتف داخل الحقيبة."],["J’habite au Maroc.","أسكن في المغرب."],["Elle habite en France.","هي تسكن في فرنسا."]],
      words: [["devant","أمام"],["derrière","خلف"],["près de","بالقرب من"],["au Maroc","في المغرب"],["en France","في فرنسا"]],
      questions: [
        ["… un stylo sur la table.",["Il est y a","Il y a","Il a"],1],
        ["Le sac est … la chaise. (تحت)",["sous","sur","dans"],0],
        ["نقول «في المغرب»:",["à Maroc","au Maroc","en Maroc"],1],
        ["Le livre est sur la table: العبارة تصف:",["وجود كتاب غير محدد","مكان كتاب معروف","ملكية كتاب"],1]
      ]
    },
    {
      steps: [
        ["السؤال عن الساعة","Quelle heure est-il ? تعني كم الساعة؟ Il est huit heures تعني الساعة الثامنة. نبدأ بالساعات الكاملة ثم نضيف الدقائق تدريجياً."],
        ["التعبير عن التوقيت","à huit heures عند الثامنة، le matin صباحاً، l’après-midi بعد الظهر، le soir مساءً."],
        ["أفعال الروتين الانعكاسية","se réveiller يستيقظ: je me réveille، tu te réveilles، elle se réveille. الضمير الانعكاسي يتغير مع الفاعل."],
        ["التكرار والعادة","toujours دائماً، souvent غالباً، parfois أحياناً، rarement نادراً، ne… jamais أبداً. ضعيها عادة قبل الفعل الأساسي، وبعد être."]
      ],
      examples: [["Quelle heure est-il ?","كم الساعة؟"],["Il est sept heures et demie.","الساعة السابعة والنصف."],["Je me couche à dix heures.","أذهب إلى النوم في العاشرة."],["Je ne travaille jamais le dimanche.","لا أعمل أبداً يوم الأحد."]],
      words: [["quelle heure","كم الساعة"],["et demie","والنصف"],["se coucher","يذهب إلى النوم"],["rarement","نادراً"]],
      questions: [
        ["Quelle heure est-il ? تعني:",["كم الساعة؟","أين تعملين؟","متى تسافرين؟"],0],
        ["Je … réveille à sept heures.",["me","te","se"],0],
        ["Rarement تعني:",["دائماً","نادراً","غالباً"],1],
        ["نقول «عند الثامنة»:",["à huit heures","en huit heures","de huit heures"],0]
      ]
    },
    {
      steps: [
        ["تصريف aller","je vais، tu vas، il/elle va، nous allons، vous allez، ils/elles vont. هذا فعل غير منتظم ويجب تثبيت تصريفه."],
        ["بناء المستقبل القريب","aller في المضارع + فعل في المصدر: Je vais étudier. لا نصرف الفعل الثاني؛ يبقى في المصدر."],
        ["النفي في المستقبل القريب","ضعي ne…pas حول aller: Je ne vais pas sortir. لا تضعي pas بين aller والفعل المصدر."],
        ["الفرق بين نية وخطة","Je travaille تعني أعمل/أدرس الآن أو عادة بحسب السياق. Je vais travailler تعني سأعمل، أي نية أو حدث قريب."]
      ],
      examples: [["Vous allez apprendre.","سوف تتعلمون."],["Elles vont arriver demain.","سيصلن غداً."],["Je ne vais pas sortir.","لن أخرج."],["On va commencer.","سنبدأ."]],
      words: [["aller","يذهب"],["demain","غداً"],["bientôt","قريباً"],["l’infinitif","المصدر"]],
      questions: [
        ["Ils … étudier ce soir.",["va","vont","allez"],1],
        ["بعد aller في futur proche يأتي:",["فعل في المصدر","فعل في الماضي","صفة"],0],
        ["النفي الصحيح:",["Je vais ne pas sortir.","Je ne vais pas sortir.","Je ne pas vais sortir."],1],
        ["Je vais travailler تعني:",["عملت","سأعمل","أعمل عادة فقط"],1]
      ]
    }
  ];
  additions.forEach((extra,i)=>{
    const lesson=lessons[i], plan=lessonPlans[i];
    if(!lesson||!plan)return;
    plan.steps.push(...extra.steps);
    lesson.examples.push(...extra.examples);
    lesson.words.push(...extra.words);
    lesson.questions.push(...extra.questions);
  });
})();