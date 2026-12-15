import type { BlogPost } from "./blog";

/**
 * CLUSTERS — Phase-2 cluster pages (30 planned). Compact, long-tail-targeted
 * patient "quick answers" sharing the /blog/{slug} URL space. Silo: each links
 * up to its guide + pillar via guideLinks (BlogView renders the silo links).
 * Batch 1 (2026-12-15): gynecomastia (his service notice) · inguinal mesh · pilonidal.
 */
export const CLUSTERS: BlogPost[] = [
  // ── C1 · gynecomastia ──
  {
    slug: "gynecomastia-surgery",
    publishedOn: "2026-12-15",
    service: "breast",
    en: {
      metaTitle: "Gynecomastia: Operation and Treatment Options",
      metaDescription:
        "Male breast enlargement (gynecomastia) is common and treatable. Understand the causes, the assessment, and the operation and treatment options — from Dr. Harman's practice in Erbil.",
      title: "Gynecomastia — what it is, and how it is treated",
      dek: "Enlarged breast tissue in men is common, usually benign — and very treatable once the cause is understood.",
      sections: [
        {
          h2: "What gynecomastia is",
          paras: [
            "Gynecomastia is growth of glandular breast tissue in men — a firm, sometimes tender disc of tissue under the nipple. It is different from simple fat deposition (pseudogynecomastia), and telling the two apart is the first step of the assessment.",
            "Common drivers: hormonal shifts, weight gain, certain medications, alcohol, and some medical conditions. It is usually benign — but a proper assessment confirms that before anything is treated.",
          ],
        },
        {
          h2: "Assessment first, then the plan",
          paras: [
            "The assessment is straightforward: examination, a focused history (medications, weight change, timing), and an ultrasound when needed — with blood tests or a mammogram if the pattern suggests them. Only then does the treatment choice make sense.",
            "Treatment is tailored: observation when it is new and settling, weight and medication review when those drive it, and an operation when the tissue persists or bothers you. The plan should be explained — not sold.",
          ],
        },
        {
          h2: "The operation and recovery",
          paras: [
            "Operation options depend on the tissue: liposuction for fatty predominance, gland excision for firm tissue, or a combination — usually through small, well-placed incisions. It is day-case work in most cases.",
            "Recovery: a compression garment, expectable bruising and swelling for days to weeks, and a final shape that settles over months. Your surgeon should set those expectations honestly before consent.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is gynecomastia dangerous?",
          a: "It is usually benign — but enlargement should be assessed to confirm that and to identify the cause. Persistent, one-sided, or hard changes get examined properly.",
        },
        {
          q: "Can it be treated without surgery?",
          a: "When a cause is found — weight, medication, a treatable condition — addressing it can reduce the tissue. Established gland tissue often needs an operation; the assessment decides which situation you are in.",
        },
        {
          q: "Will the enlargement come back after surgery?",
          a: "When the gland tissue is properly removed, results are durable — but ongoing drivers (weight, medications) are addressed too, or they can push the remaining tissue again.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "Want a straight answer about your case?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الجنجوماستيا (تكبير الثدي عند الرجال): الخيارات العلاجية والجراحية",
      metaDescription:
        "تكبير الثدي عند الرجال (الجنجوماستيا) شائع وقابل للعلاج. تعرّف على الأسباب والتقييم وخيارات العملية والعلاج — من ممارسة د. هرمان في أربيل.",
      title: "الجنجوماستيا — ما هي، وكيف تُعالج",
      dek: "تكبير نسيج الثدي عند الرجال شائع، وعادة حميد — وقابل للعلاج جداً بعد فهم السبب.",
      sections: [
        {
          h2: "ما هي الجنجوماستيا",
          paras: [
            "الجنجوماستيا نمو نسيج ثدي غدي عند الرجال — قرص صلب، وأحياناً مؤلم، تحت الحلمة. تختلف عن ترسيب الدهون البسيط (الجنجوماستيا الكاذبة)، والتمييز بينهما هو أول خطوات التقييم.",
            "المحركات الشائعة: تغيرات هرمونية، زيادة الوزن، أدوية معينة، الكحول، وبعض الحالات الطبية. عادة حميدة — لكن تقييماً صحيحاً يؤكد ذلك قبل علاج أي شيء.",
          ],
        },
        {
          h2: "التقييم أولاً، ثم الخطة",
          paras: [
            "التقييم مباشر: فحص، تاريخ مركّز (الأدوية، تغير الوزن، التوقيت)، وموجات فوق صوتية عند الحاجة — مع تحاليل دم أو تصوير ثدي إذا اقتراح النمط ذلك. عندها فقط يصير اختيار العلاج منطقياً.",
            "العلاج مخصص: مراقبة عندما يكون حديثاً ومهدئاً، مراجعة الوزن والأدوية عندما تكون هي المحرّك، وعملية عندما يستمر النسيج أو يزعجك. يجب شرح الخطة — لا بيعها.",
          ],
        },
        {
          h2: "العملية والتعافي",
          paras: [
            "خيارات العملية تعتمد على النسيج: شفط دهون للسيادة الدهنية، استئصال الغدة للنسيج الصلب، أو مزيج — عادةً عبر شقوق صغيرة ومدروسة. عمل اليوم ذاته في معظم الحالات.",
            "التعافي: ضمادة ضاغطة، تورم وكدمات متوقعة لأيام أو أسابيع، وشكل نهائي يستقر على أشهر. ينبغي لجراحك وضع هذه التوقعات بصدق قبل الموافقة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الجنجوماستيا خطيرة؟",
          a: "عادة حميدة — لكن التكبير يُقيَّم لتأكيد ذلك ولمعرفة السبب. التغيرات المستمرة أو أحادية الجانب أو الصلبة تُفحص بشكل صحيح.",
        },
        {
          q: "هل تُعالج دون جراحة؟",
          a: "عند العثور على سبب — وزن، دواء، حالة قابلة للعلاج — معالجته قد تقلل النسيج. النسيج الغدي الراسخ غالباً يحتاج عملية؛ التقييم يقرر أي موقف أنت فيه.",
        },
        {
          q: "هل يعود التكبير بعد الجراحة؟",
          a: "عند إزالة النسيج الغدي بشكل صحيح، النتائج دائمة — لكن المحركات المستمرة (الوزن، الأدوية) تُعالج أيضاً، وإلا يمكنها دفع النسيج المتبقي مجدداً.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "تريد إجابة صريحة عن حالتك؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "بە مەمکبوونی پیاوان (نێرە مەمک): هەڵبژاردنەکانی نەشتەرگەری و چارەسەر",
      metaDescription:
        "گەورەبوونی بافتی مەمک لە پیاواندا (بە مەمکبوونی پیاوان یان نێرە مەمک) باوە و چارەسەری دەکرێت. هۆکارەکان، هەڵسەنگاندن، و هەڵبژاردنەکانی نەشتەرگەری و چارەسەر تێبگە — لە ڕەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "بە مەمکبوونی پیاوان (نێرە مەمک) — چییە، و چۆن چارەسەر دەکرێت",
      dek: "گەورەبوونی بافتی مەمک لە پیاواندا باوە، زۆرجار بە حەز — و زۆر چارەسەر دەکرێت کاتێک هۆکارەکە تێبگەیت.",
      sections: [
        {
          h2: "بە مەمکبوونی پیاوان چییە",
          paras: [
            "بە مەمکبوونی پیاوان گەشەی بافتی غدیی مەمک لە پیاواندا — تەختەیەکی سەخت، هەندێک جار ئاگردار، لە ژێر سووکەوە. جیاوازە لە تەنها دانینی چەوری (pseudogynecomastia)، و جیاکردنەوەیان یەکەم هەنگاوی هەڵسەنگاندنەکەیە.",
            "هۆکارە باوەکان: گۆڕانکاری هۆرمۆنی، زیادبوونی وزن، هەندێک دەرمان، کحول، و هەندێک دۆخی پزیشکی. زۆرجار بە حەزن — بەڵام هەڵسەنگاندنی ڕاست ئەوە دەڵێتەوە پێش چارەسەری هەر شتێک.",
          ],
        },
        {
          h2: "یەکەم هەڵسەنگاندن، پاشان پلانەکە",
          paras: [
            "هەڵسەنگاندنەکە ڕاستەقینەیە: پشکنین، مێژووی تایبەت (دەرمان، گۆڕانی وزن، کات)، و سۆنار لە کاتی پێویستدا — لەگەڵ تاقیکردنەوەی خوێن یان مامۆگرافی ئەگەر شێوازەکە ئەوە بڵێت. تەنها لەو کاتەدا هەڵبژاردنی چارەسەرەکە تێدەگەیت.",
            "چارەسەر تایبەتە: چاودێری کاتێک نوێیە و ئارام دەبێتەوە، پێداچوونەوەی وزن و دەرمان کاتێک ئەوان هۆکارن، و نەشتەرگەری کاتێک بافتەکە بەردەوام بێت یان ئازارت لێ بکات. پلانەکە دەبێت پێت بڵێدرێتەوە — نە فرۆشتن.",
          ],
        },
        {
          h2: "نەشتەرگەرییەکە و چاکبوونەوە",
          paras: [
            "هەڵبژاردنەکانی نەشتەرگەری بەپێی بافتەکەن: لیپوساکشن بۆ چەوری زیاتر، لابردنی غدە بۆ بافتی سەخت، یان تێکەڵەیەک — زۆرجار بە برینی بچووک و شوێنی بیرکراو. کاری هەمان ڕۆژە لە زۆربەی دۆخەکاندا.",
            "چاکبوونەوە: جلی پەستانەوە، برینخواران و گۆشکردنەوەی چاوەڕوانکراو بۆ چەند ڕۆژ تا هەفتە، و شێوازیەکی کۆتایی کە لە ماوەی مانگەکاندا دادەنرێتەوە. نەشتەرگەرەکەت دەبێت ئەو چاوەڕوانییانە بە ڕاستی پێش ڕەزامەندی دابنێت.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا بە مەمکبوونی پیاوان مەترسیدارە؟",
          a: "زۆرجار بە حەزە — بەڵام گەورەبوونەکە دەبێت هەڵبژێندرێتەوە بۆ پشتڕاستکردنەوەی ئەوە و دۆزینەوەی هۆکار. گۆڕانکارییە بەردەوام یان تاکە لای یان سەختەکان بە دروستی پشکنین دەکرێن.",
        },
        {
          q: "ئایا دەکرێت بێ نەشتەرگەری چارەسەر بکرێت؟",
          a: "کاتێک هۆکارێک دەدۆزرێتەوە — وزن، دەرمان، دۆخێکی چارەسەرکراو — مامەڵەکردنی دەتوانێت بافتەکە کەم بکاتەوە. بافتی غدیی دامەزراو زۆرجار پێویستی بە نەشتەرگەری هەیە؛ هەڵسەنگاندنەکە دیاری دەکات کام دۆخت تێدایە.",
        },
        {
          q: "ئایا دوای نەشتەرگەری دووبارە دەبێتەوە؟",
          a: "کاتێک بافتی غدەکە بە دروستی دەخرێتە دەرەوە، ئەنجامەکان بەردەوامن — بەڵام ئەو هۆکارە بەردەوامانە (وزن، دەرمان) دەبێت مامەڵەیان لەگەڵ بکرێت، وە دەتوانن بافتی ماوە دووبارە دابەشن.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "دەتەوێت وەڵامێکی ڕاست بۆ دۆخی خۆت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C2 · inguinal mesh ──
  {
    slug: "inguinal-hernia-mesh",
    publishedOn: "2026-12-15",
    service: "hernia",
    en: {
      metaTitle: "Inguinal Hernia Mesh: What It Is and Why It Is Used",
      metaDescription:
        "Mesh (quality-mesh) in inguinal hernia repair is a permanent support that lowers recurrence. Understand what it is, where it is placed, and the questions worth asking. From Dr. Harman's practice in Erbil.",
      title: "Inguinal hernia mesh — the honest explanation",
      dek: "Mesh is the single most discussed part of hernia surgery. Here is what it does, in plain language.",
      sections: [
        {
          h2: "What mesh actually is",
          paras: [
            "Mesh is a permanent, flexible support — like a scaffold — that reinforces the abdominal wall where the hernia came through. In inguinal hernia repair it is used in both open and laparoscopic (keyhole) techniques, and it is the main reason recurrence rates fell so dramatically.",
            "It is placed flat, without tension, and integrates with the tissue over weeks. The international track record of quality mesh in hernia repair is long and reassuring — your surgeon should be able to name the type used and why it fits your case.",
          ],
        },
        {
          h2: "Open or keyhole — the mesh travels with the technique",
          paras: [
            "In open repair the mesh is placed through a small groin incision; in laparoscopic repair it is placed from inside through three tiny ports. Both use quality mesh; the choice depends on your hernia, your history and your surgeon's assessment.",
            "What patients most want to know — sensation, recovery, and long-term comfort — is discussed before surgery for your specific technique, not in generalities.",
          ],
        },
        {
          h2: "Questions worth asking",
          paras: [
            "Which mesh and which technique do you recommend for me, and why? How many of these do you perform? What are the specific risks in my case — infection, chronic pain, recurrence? What does follow-up look like?",
            "A surgeon who uses quality mesh in both open and laparoscopic approaches should answer all of them simply.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is mesh permanent?",
          a: "Yes — it is designed to stay and support the wall long-term. It integrates with your tissue; it is not removed later.",
        },
        {
          q: "Is keyhole repair with mesh better than open?",
          a: "Neither is universally better — the technique is matched to the hernia and the patient. What matters is quality mesh, sound technique, and honest counselling.",
        },
        {
          q: "Can the mesh cause long-term pain?",
          a: "Chronic pain is a recognised but uncommon risk, discussed at consent with your individual risk factors. Technique and mesh placement quality matter — ask about both.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "Hernia questions deserve direct answers",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "شبكة الفتق الإربي: ما هي ولماذا تُستخدم",
      metaDescription:
        "الشبك (شبك الجودة) في إصلاح الفتق الإربي دعم دائم يقلل الانتكاس. تعرّف على ما هي، وأين توضع، والأسئلة التي تستحق السؤال. من ممارسة د. هرمان في أربيل.",
      title: "شبك الفتق الإربي — الشرح الصريح",
      dek: "الشبك أكثر جزء يُناقش في جراحة الفتق. إليك ما يفعله، بلغة بسيطة.",
      sections: [
        {
          h2: "ما هي الشبك فعلاً",
          paras: [
            "الشبك دعم دائم ومرن — كهياكل — يقوي جدار البطن حيث خرج الفتق. في إصلاح الفتق الإربي يُستخدم في التقنيتين المفتوحة والتنظيرية (المنظار)، وهو السبب الرئيسي لانخفاض معدلات الانتكاس بشكل كبير.",
            "يُوضع مسطحاً، دون توتر، ويندمج مع النسيج خلال أسابيع. السجل الدولي لشبك الجودة في إصلاح الفتق طويل ومطمئن — ينبغي لجراحك أن يسمي النوع المستخدم ولماذا يناسب حالتك.",
          ],
        },
        {
          h2: "مفتوح أو منظار — الشبك يرافق التقنية",
          paras: [
            "في الإصلاح المفتوح يُوضع الشبك عبر شق صغير في الأربية؛ وفي التنظيري يُوضع من الداخل عبر ثلاث منافذ صغيرة. كلاهما يستخدم شبك الجودة؛ الاختيار يعتمد على فتقك وتاريخك وتقييم جراحك.",
            "ما يريد معرفته المرضى أكثر — الإحساس، التعافي، والراحة طويلة المدى — يُناقش قبل الجراحة لتقنيتك المحددة، لا بعبارات عامة.",
          ],
        },
        {
          h2: "أسئلة تستحق السؤال",
          paras: [
            "أي شبك وأي تقنية تنصحني بها، ولماذا؟ كم عدد هذه العمليات تُجري؟ ما المخاطر المحددة في حالتي — العدوى، الألم المزمن، الانتكاس؟ كيف تبدو المتابعة؟",
            "جراح يستخدم شبك الجودة في المفتوح والمنظار يجب أن يجيب عن كل ذلك ببساطة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الشبك دائم؟",
          a: "نعم — مصمَّم ليبقى ويدعم الجدار على المدى الطويل. يندمج مع نسيجك؛ لا يُزال لاحقاً.",
        },
        {
          q: "هل الإصلاح التنظيري بالشبك أفضل من المفتوح؟",
          a: "لا أحد أفضل على الإطلاق — تُطابَق التقنية مع الفتق والمريض. المهم هو شبك الجودة، تقنية سليمة، ومشورة صادقة.",
        },
        {
          q: "هل يمكن أن يسبب الشبك ألمًا طويل الأمد؟",
          a: "الألم المزمن خطر معترف به لكنه غير شائع، يُناقش عند الموافقة مع عوامل خطرك الفردية. جودة التقنية ووضع الشبك مهمة — اسأل عن كليهما.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "أسئلة الفتق تستحق إجابات مباشرة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "مێش (شەبەکە)ی فتقی سەرمیزەلان: چییە و بۆ بەکار دەهێنرێت",
      metaDescription:
        "مێش (شەبەکە)ی پێوەنداری کوالیتی لە چاککردنەوەی فتقی سەرمیزەلاندا پشتگیرییەکی بەردەوامە کە دووبارەبوونەوە کەم دەکاتەوە. چییە، لە کوێ دادەنرێت، و پرسیارە شایانی پرسیار تێبگە. لە ڕەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "مێش (شەبەکە)ی فتقی سەرمیزەلان — ڕوونکردنەوەی ڕاستەقینە",
      dek: "مێش (شەبەکە) ئەو بەشەیەی زیاتر لە نەشتەرگەری فتقدا گفتوگۆ دەکرێت. ئەوەی دەیکات، بە زمانی سادە.",
      sections: [
        {
          h2: "مێش (شەبەکە) بەڕاستی چییە",
          paras: [
            "مێش (شەبەکە) پشتگیرییەکی بەردەوام و نەرمە — وەک ستۆنی — کە دیواری سک بەهێز دەکاتەوە لەو شوێنەی فتقی سەرمیزەلان دەرکەوت. لە چاککردنەوەی فتقی سەرمیزەلاندا لە هەردوو تەکنیکی کراوە و کلیلچی (لاپرۆسکۆپ) بەکاردێت، و سەرەکیترین هۆکاری ئەوەیە ئاستی دووبارەبوونەوە زۆر کەم بووەتەوە.",
            "بە بێ کێشە دادەنرێت، و لە ماوەی چەند هەفتەیەکدا لەگەڵ بافتەکە تێدەچێت. مێژووی نێودەوڵەتی مێشی پێوەنداری کوالیتی لە چاککردنەوەی فتقدا درێژ و ئارامکەرە — نەشتەرگەرەکەت دەبێت بتوانێت جۆری بەکارهێنراو و بۆ چی گونجای دۆخی تۆیە بڵێت.",
          ],
        },
        {
          h2: "کراوە یان کلیلچی — مێش لەگەڵ تەکنیکەکە دەچێت",
          paras: [
            "لە چاککردنەوەی کراودا مێش بە برینێکی بچووکی ناو زەوی دادەنرێت؛ لە کلیلچیدا لە ناوەوە بە سێ کونی بچووک دادەنرێت. هەردووک مێشی پێوەنداری کوالیتی بەکاردێن؛ هەڵبژاردن بەپێی فتقەکەت، مێژووت و هەڵسەنگاندنی نەشتەرگەرەکەتە.",
            "ئەوەی نەخۆشان زیاتر دەیانەوێت بزانن — هەست، چاکبوونەوە، و ئارامی درێژخایەن — پێش نەشتەرگەری بۆ تەکنیکی تایبەتی تۆ گفتوگۆ دەکرێت، نە بە گشتی.",
          ],
        },
        {
          h2: "پرسیارە شایانی پرسیار",
          paras: [
            "کام مێش و کام تەکنیک بۆ من پێشنیار دەکەیت، و بۆ؟ چەند جار ئەم نەشتەرگەرییە ئەنجام دەدەیت؟ ئەو هەڕەشە تایبەتانەی لە دۆخی مندا چین — کوژانەوە، ژانی بەردەوام، دووبارەبوونەوە؟ شوێنکەوتنەکە چۆنە؟",
            "نەشتەرگەرێک کە مێشی پێوەنداری کوالیتی لە هەردوو ڕێگای کراو و کلیلچیدا بەکاردێن دەبێت بە ئاسایی بە هەموویان وەڵام بدات.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا مێش بەردەوامە؟",
          a: "بەڵێ — بۆ ئەوەی بمێنێتەوە و دیوارەکە بۆ ماوەی درێژ پشتگیری بکات دیزاین کراوە. لەگەڵ بافتەکەت تێدەچێت؛ دوای کات نادەخرێتە دەرەوە.",
        },
        {
          q: "ئایا چاککردنەوەی کلیلچی لەگەڵ مێش باوترە لە کراوە؟",
          a: "هیچیان لە گشتی باوتر نین — تەکنیکەکە بەپێی فتق و نەخۆش دەگونجێندرێت. ئەوەی گرنگە مێشی پێوەنداری کوالیتی، تەکنیکی سەلامەت، و ڕاوێژی ڕاستەقینەیە.",
        },
        {
          q: "ئایا مێش دەتوانێت ژانی درێژخایەن دروست بکات؟",
          a: "ژانی بەردەوام هەڕەشەیەکی ناسراوە بەڵام نایابە، لە کاتی ڕەزامەندیدا لەگەڵ ئامرازە تایبەتەکانت گفتوگۆ دەکرێت. کوالیتی تەکنیک و شوێنی دانینی مێش گرنگن — لە هەردووک بپرسە.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "پرسیارەکانی فتق شایانی وەڵامی ڕاستن",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C3 · pilonidal ──
  {
    slug: "pilonidal-sinus-treatment",
    publishedOn: "2026-12-15",
    service: "colorectal",
    en: {
      metaTitle: "Pilonidal Sinus: Treatment Options and Recovery",
      metaDescription:
        "Pilonidal disease near the tailbone is common in young adults — infected it needs prompt care, and definitive treatment is planned to prevent recurrence. From Dr. Harman's practice in Erbil.",
      title: "Pilonidal sinus — from infection to definitive treatment",
      dek: "A small pit near the tailbone that keeps flaring is not 'just a boil' — it has a name, a pathway, and a fix.",
      sections: [
        {
          h2: "What pilonidal disease is",
          paras: [
            "Pilonidal disease is a chronic problem in the skin crease near the tailbone, where hair and debris collect in small pits and tracts. It flares as a painful, red, sometimes draining swelling — and quiet periods between flares are part of the pattern.",
            "It is common in young adults, and sitting, friction and hair are its fuel. It is not contagious and not dangerous — but untreated flares can form abscesses that need urgent drainage.",
          ],
        },
        {
          h2: "Acute flare first, definitive plan after",
          paras: [
            "An acute abscess is treated first — drainage and antibiotics when indicated — and the definitive plan is made once the inflammation settles. Definitive options range from pit removal and tract procedures to wider excision techniques, chosen for the pattern of your disease and the healing trade-offs.",
            "The honest part of the counselling: pilonidal can recur, and the technique chosen should be the one with the best balance of healing time and recurrence for your case — including wound-care logistics you can actually follow.",
          ],
        },
        {
          h2: "Recovery and prevention",
          paras: [
            "Recovery depends on the technique — from quick clinic healing to several weeks of dressings. Hair control in the area, hygiene, avoiding prolonged sitting during healing, and the specific wound instructions are what protect the result.",
            "The follow-up plan matters as much as the operation: a pilonidal wound that is not watched is a wound that can quietly fail.",
          ],
        },
      ],
      faqs: [
        {
          q: "Will it come back after surgery?",
          a: "Recurrence depends on the technique and on aftercare — hair control and hygiene especially. Choosing the right procedure for your pattern and following the wound plan are what keep it away.",
        },
        {
          q: "Do I need surgery for every flare?",
          a: "No — acute flares are treated with drainage and medication, and the definitive procedure is planned when the area is calm. Rushing surgery into inflamed tissue is rarely the right call.",
        },
        {
          q: "How long is recovery?",
          a: "From days to several weeks depending on the technique — your surgeon should tell you which one fits you and what its wound care actually demands.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "Flares that keep returning deserve a definitive plan",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الناسور العصعصي: خيارات العلاج والتعافي",
      metaDescription:
        "المرض العصعصي قرب عظمة العصعص شائع عند الشباب — عندما يالتهاب يحتاج عناية عاجلة، والعلاج النهائي يُخطط لمنع الانتكاس. من ممارسة د. هرمان في أربيل.",
      title: "الناسور العصعصي — من الالتهاب إلى العلاج النهائي",
      dek: "حفرة صغيرة قرب العصعص تالتهاب مراراً ليست «دمّلة» فقط — لها اسم ومسار وعلاج.",
      sections: [
        {
          h2: "ما هو المرض العصعصي",
          paras: [
            "المرض العصجابي مشكلة مزمنة في ثنية الجلد قرب عظمة العصعص، حيث يتجمع الشعر والحطام في حفر وقنوات صغيرة. يالتهاب كتورم مؤلم أحمر، أحياناً مفرز — وفترات الهدوء بين النوبات جزء من النمط.",
            "شائع عند الشباب، والجلوس والاحتكاك والشعر وقوده. ليس معدياً وليس خطيراً — لكن الالتهابات غير المعالجة قد تكوّن خراجات تحتاج تصريفاً عاجلاً.",
          ],
        },
        {
          h2: "النوبة الحادة أولاً، الخطة النهائية بعد",
          paras: [
            "الخراج الحاد يُعالج أولاً — تصريف ومضادات حيوية عند اللزوم — وتُوضع الخطة النهائية بعد استقرار الالتهاب. الخيارات النهائية تتراوح من إزالة الحفر وإجراءات القنوات إلى تقنيات الاستئصال الأوسع، تُختار حسب نمط مرضك ومقايضات الالتئام.",
            "الجزء الصريح من المشورة: المرض العصعصي قد يعود، والتقنية المختارة يجب أن تكون الأفضل توازناً بين زمن الالتئام والانتكاس لحالتك — بما فيها لوجستيات العناية بالجرح التي يمكنك فعلاً اتباعها.",
          ],
        },
        {
          h2: "التعافي والوقاية",
          paras: [
            "التعافي يعتمد على التقنية — من التئام سريع في العيادة إلى عدة أسابيع من الضمادات. ضبط الشعر في المنطقة، النظافة، تجنب الجلسات الطويلة أثناء الالتئام، وتعليمات الجرح المحددة هي ما يحمي النتيجة.",
            "خطة المتابعة لا تقل أهمية عن العملية: جرح عصعصي لا يُراقب هو جرح يمكن أن يفشل بهدوء.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يعود بعد الجراحة؟",
          a: "الانتكاس يعتمد على التقنية والعناية اللاحقة — ضبط الشعر والنظافة خصوصاً. اختيار الإجراء المناسب لنمطك واتباع خطة الجرح هو ما يبقيه بعيداً.",
        },
        {
          q: "هل أحتاج جراحة لكل نوبة؟",
          a: "لا — النوبات الحادة تُعالج بالتصريف والدواء، والإجراء النهائي يُخطط عندما تهدأ المنطقة. استعجال الجراحة في نسيج ملتهب نادراً ما يكون القرار الصحيح.",
        },
        {
          q: "كم يستغرق التعافي؟",
          a: "من أيام إلى عدة أسابيع حسب التقنية — جراحك ينبغي أن يخبرك بأيها يناسبك وما تتطلبه عنايته بالجرح فعلاً.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "نوبات متكررة تستحق خطة نهائية",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "کیسەی مووینە (ناسوری دووکوڵ): هەڵبژاردنەکانی چارەسەر و چاکبوونەوە",
      metaDescription:
        "کیسەی مووینە لە نزیکی ئێسکی دووکوڵدا لە گەنجاندا باوە — کاتێک کوژ دەبێت پێویستی بە چاودێری خێرا هەیە، و چارەسەری کۆتایی بۆ ئەوەی دووبارە نەبێتەوە پلان دەکرێت. لە ڕەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "کیسەی مووینە — لە کوژانەوەوە تا چارەسەری کۆتایی",
      dek: "کونێکی بچووک لە نزیکی ئێسکی دووکوڵدا کە بەردەوام دەدرێتەوە «قەڵەویەک» نییە — ناوی هەیە، ڕێگای هەیە، و چارەسەری هەیە.",
      sections: [
        {
          h2: "کیسەی مووینە چییە",
          paras: [
            "کیسەی مووینە کێشەیەکی بەردەوامی پێست لە شکستی نزیکی ئێسکی دووکوڵدا، کە موو و خۆراک لە کون و ڕێگا بچوووەکان کۆ دەبنەوە. وەک گۆشکێکی ئاگردار و سوور دەدرێتەوە، هەندێک جار دەرد دەکات — و ماوە ئارامەکان لە نێوان دانانەوەکاندا بەشێکن لە شێوازەکە.",
            "لە گەنجاندا باوە، و نیشتن، ئاشکردن و موو زەوییەکەی دەکەن. ناگەڕێت و مەترسیدار نییە — بەڵام دانانەوە چارەسەرنەکراوەکان دەتوانن خۆڵەمێش دروست بکەن کە پێویستیان بە دەردەکردنی خێرا هەیە.",
          ],
        },
        {
          h2: "یەکەم دانانەوەی توند، پاشان پلانی کۆتایی",
          paras: [
            "خۆڵەمێشی توند یەکەم چارەسەر دەکرێت — دەردەکردن و دەرمانی کوژانەوە لە کاتی پێویستدا — و پلانی کۆتایی دوای ئارامبوونەوەی التهابەکە دادەنرێت. هەڵبژاردنەکانی کۆتایی لە لابردنی کونەکان و ڕەفتاری ڕێگاکانەوە تا تەکنیکە گەورەکانی لابردن، بەپێی شێوازی نەخۆشییەکەت و ئاڵۆزیی چاکبوونەوە دەبژێندرێن.",
            "بەشی ڕاستەقینەی ڕاوێژەکە: کیسەی مووینە دەتوانێت دووبارە بێتەوە، و ئەو تەکنیکەی دەبژێندرێت دەبێت ئەوەی باوترین هاوسەنگیی کاتی چاکبوونەوە و دووبارەبوونەوە بۆ دۆخی تۆ بێت — لەوانەوە ئەو چارەسەری برینی کە بەڕاستی دەتوانیت شوێنی بکەیت.",
          ],
        },
        {
          h2: "چاکبوونەوە و پاراستن",
          paras: [
            "چاکبوونەوە بەپێی تەکنیکەکەیە — لە چاکبوونەوەی خێرای کلینیکەوە تا چەند هەفتە پانی. ڕێکخستنی موو لە ناوچەکەدا، پاکی، دوورکەوتنەوە لە نیشتنی درێژ لە کاتی چاکبوونەوەدا، و ئەو ڕێنمایی تایبەتانەی برینەکە ئەوەیە پاراستنی ئەنجامەکە دەکەن.",
            "پلانی شوێنکەوتن هەمان قەدەری نەشتەرگەرییەکە گرنگە: برینێکی کیسەی مووینە کە چاودێری ناکرێت برینێکە کە بە ناڕوونی سەرکەوتوو نابێت.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا دوای نەشتەرگەری دووبارە دەبێتەوە؟",
          a: "دووبارەبوونەوە بەپێی تەکنیک و چاودێری دواوەیە — ڕێکخستنی موو و پاکی تایبەتن. هەڵبژاردنی ڕەفتاری گونجاو بۆ شێوازی تۆ و شوێنکەوتنی پلانی برینەکە ئەوەیە لێی دووری دەکات.",
        },
        {
          q: "ئایا بۆ هەموو دانانەوەیەک نەشتەرگەریم پێویستە؟",
          a: "نەخێر — دانانەوەی توندەکان بە دەردەکردن و دەرمان چارەسەر دەکرێن، و ڕەفتاری کۆتایی کاتێک ناوچەکە ئارامە پلان دەکرێت. خێراکردنی نەشتەرگەری لە بافتی التهاباودا کەم جار بڕیاری ڕاستە.",
        },
        {
          q: "چاکبوونەوە چەند دەخایەنێت؟",
          a: "لە چەند ڕۆژێکەوە تا چەند هەفتە بەپێی تەکنیک — نەشتەرگەرەکەت دەبێت پێت بڵێت کامی گونجایتە و چارەسەری برینەکەی چی دەوێت.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "دانانەوەی دووبارەبوونەوە شایانی پلانی کۆتایین",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC ڕێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە ڕێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
];
