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
        "گەورەبوونی بافتی مەمک لە پیاواندا (بە مەمکبوونی پیاوان یان نێرە مەمک) باوە و چارەسەری دەکرێت. هۆکارەکان، هەڵسەنگاندن، و هەڵبژاردنەکانی نەشتەرگەری و چارەسەر تێبگە — لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "بە مەمکبوونی پیاوان (نێرە مەمک) — چییە، و چۆن چارەسەر دەکرێت",
      dek: "گەورەبوونی بافتی مەمک لە پیاواندا باوە، زۆرجار بە حەز — و زۆر چارەسەر دەکرێت کاتێک هۆکارەکە تێبگەیت.",
      sections: [
        {
          h2: "بە مەمکبوونی پیاوان چییە",
          paras: [
            "بە مەمکبوونی پیاوان گەشەی بافتی رژێنی مەمک لە پیاواندا — تەختەیەکی سەخت، هەندێک جار ئاگردار، لە ژێر سووکەوە. جیاوازە لە تەنها دانینی چەوری (pseudogynecomastia)، و جیاکردنەوەیان یەکەم هەنگاوی هەڵسەنگاندنەکەیە.",
            "هۆکارە باوەکان: گۆڕانکاری هۆرمۆنی، زیادبوونی وزن، هەندێک دەرمان، کحول، و هەندێک دۆخی پزیشکی. زۆرجار بە حەزن — بەڵام هەڵسەنگاندنی راست ئەوە دەڵێتەوە پێش چارەسەری هەر شتێک.",
          ],
        },
        {
          h2: "یەکەم هەڵسەنگاندن، پاشان پلانەکە",
          paras: [
            "هەڵسەنگاندنەکە راستەقینەیە: پشکنین، مێژووی تایبەت (دەرمان، گۆڕانی وزن، کات)، و سۆنار لە کاتی پێویستدا — لەگەڵ تاقیکردنەوەی خوێن یان مامۆگرافی ئەگەر شێوازەکە ئەوە بڵێت. تەنها لەو کاتەدا هەڵبژاردنی چارەسەرەکە تێدەگەیت.",
            "چارەسەر تایبەتە: چاودێری کاتێک نوێیە و ئارام دەبێتەوە، پێداچوونەوەی وزن و دەرمان کاتێک ئەوان هۆکارن، و نەشتەرگەری کاتێک بافتەکە بەردەوام بێت یان ئازارت لێ بکات. پلانەکە دەبێت پێت بڵێدرێتەوە — نە فرۆشتن.",
          ],
        },
        {
          h2: "نەشتەرگەرییەکە و چاکبوونەوە",
          paras: [
            "هەڵبژاردنەکانی نەشتەرگەری بەپێی بافتەکەن: لیپوساکشن بۆ چەوری زیاتر، لابردنی رژێن بۆ بافتی سەخت، یان تێکەڵەیەک — زۆرجار بە برینی بچووک و شوێنی بیرکراو. کاری هەمان رۆژە لە زۆربەی دۆخەکاندا.",
            "چاکبوونەوە: جلی پەستانەوە، برینخواران و گۆشکردنەوەی چاوەڕوانکراو بۆ چەند رۆژ تا هەفتە، و شێوازیەکی کۆتایی کە لە ماوەی مانگەکاندا دادەنرێتەوە. نەشتەرگەرەکەت دەبێت ئەو چاوەڕوانییانە بە راستی پێش رەزامەندی دابنێت.",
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
          a: "کاتێک هۆکارێک دەدۆزرێتەوە — وزن، دەرمان، دۆخێکی چارەسەرکراو — مامەڵەکردنی دەتوانێت بافتەکە کەم بکاتەوە. بافتی رژێنی دامەزراو زۆرجار پێویستی بە نەشتەرگەری هەیە؛ هەڵسەنگاندنەکە دیاری دەکات کام دۆخت تێدایە.",
        },
        {
          q: "ئایا دوای نەشتەرگەری دووبارە دەبێتەوە؟",
          a: "کاتێک بافتی رژێنکە بە دروستی دەخرێتە دەرەوە، ئەنجامەکان بەردەوامن — بەڵام ئەو هۆکارە بەردەوامانە (وزن، دەرمان) دەبێت مامەڵەیان لەگەڵ بکرێت، وە دەتوانن بافتی ماوە دووبارە دابەشن.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "دەتەوێت وەڵامێکی راست بۆ دۆخی خۆت؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
        "مێش (شەبەکە)ی پێوەنداری کوالیتی لە چاککردنەوەی فتقی سەرمیزەلاندا پشتگیرییەکی بەردەوامە کە دووبارەبوونەوە کەم دەکاتەوە. چییە، لە کوێ دادەنرێت، و پرسیارە شایانی پرسیار تێبگە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "مێش (شەبەکە)ی فتقی سەرمیزەلان — روونکردنەوەی راستەقینە",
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
            "نەشتەرگەرێک کە مێشی پێوەنداری کوالیتی لە هەردوو رێگای کراو و کلیلچیدا بەکاردێن دەبێت بە ئاسایی بە هەموویان وەڵام بدات.",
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
          a: "هیچیان لە گشتی باوتر نین — تەکنیکەکە بەپێی فتق و نەخۆش دەگونجێندرێت. ئەوەی گرنگە مێشی پێوەنداری کوالیتی، تەکنیکی سەلامەت، و راوێژی راستەقینەیە.",
        },
        {
          q: "ئایا مێش دەتوانێت ژانی درێژخایەن دروست بکات؟",
          a: "ژانی بەردەوام هەڕەشەیەکی ناسراوە بەڵام نایابە، لە کاتی رەزامەندیدا لەگەڵ ئامرازە تایبەتەکانت گفتوگۆ دەکرێت. کوالیتی تەکنیک و شوێنی دانینی مێش گرنگن — لە هەردووک بپرسە.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "پرسیارەکانی فتق شایانی وەڵامی راستن",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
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
        "کیسەی مووینە لە نزیکی ئێسکی دووکوڵدا لە گەنجاندا باوە — کاتێک کوژ دەبێت پێویستی بە چاودێری خێرا هەیە، و چارەسەری کۆتایی بۆ ئەوەی دووبارە نەبێتەوە پلان دەکرێت. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "کیسەی مووینە — لە کوژانەوەوە تا چارەسەری کۆتایی",
      dek: "کونێکی بچووک لە نزیکی ئێسکی دووکوڵدا کە بەردەوام دەدرێتەوە «قەڵەویەک» نییە — ناوی هەیە، رێگای هەیە، و چارەسەری هەیە.",
      sections: [
        {
          h2: "کیسەی مووینە چییە",
          paras: [
            "کیسەی مووینە کێشەیەکی بەردەوامی پێست لە شکستی نزیکی ئێسکی دووکوڵدا، کە موو و خۆراک لە کون و رێگا بچوووەکان کۆ دەبنەوە. وەک گۆشکێکی ئاگردار و سوور دەدرێتەوە، هەندێک جار دەرد دەکات — و ماوە ئارامەکان لە نێوان دانانەوەکاندا بەشێکن لە شێوازەکە.",
            "لە گەنجاندا باوە، و نیشتن، ئاشکردن و موو زەوییەکەی دەکەن. ناگەڕێت و مەترسیدار نییە — بەڵام دانانەوە چارەسەرنەکراوەکان دەتوانن خۆڵەمێش دروست بکەن کە پێویستیان بە دەردەکردنی خێرا هەیە.",
          ],
        },
        {
          h2: "یەکەم دانانەوەی توند، پاشان پلانی کۆتایی",
          paras: [
            "خۆڵەمێشی توند یەکەم چارەسەر دەکرێت — دەردەکردن و دەرمانی کوژانەوە لە کاتی پێویستدا — و پلانی کۆتایی دوای ئارامبوونەوەی التهابەکە دادەنرێت. هەڵبژاردنەکانی کۆتایی لە لابردنی کونەکان و رەفتاری رێگاکانەوە تا تەکنیکە گەورەکانی لابردن، بەپێی شێوازی نەخۆشییەکەت و ئاڵۆزیی چاکبوونەوە دەبژێندرێن.",
            "بەشی راستەقینەی راوێژەکە: کیسەی مووینە دەتوانێت دووبارە بێتەوە، و ئەو تەکنیکەی دەبژێندرێت دەبێت ئەوەی باوترین هاوسەنگیی کاتی چاکبوونەوە و دووبارەبوونەوە بۆ دۆخی تۆ بێت — لەوانەوە ئەو چارەسەری برینی کە بەڕاستی دەتوانیت شوێنی بکەیت.",
          ],
        },
        {
          h2: "چاکبوونەوە و پاراستن",
          paras: [
            "چاکبوونەوە بەپێی تەکنیکەکەیە — لە چاکبوونەوەی خێرای کلینیکەوە تا چەند هەفتە پانی. رێکخستنی موو لە ناوچەکەدا، پاکی، دوورکەوتنەوە لە نیشتنی درێژ لە کاتی چاکبوونەوەدا، و ئەو رێنمایی تایبەتانەی برینەکە ئەوەیە پاراستنی ئەنجامەکە دەکەن.",
            "پلانی شوێنکەوتن هەمان قەدەری نەشتەرگەرییەکە گرنگە: برینێکی کیسەی مووینە کە چاودێری ناکرێت برینێکە کە بە ناڕوونی سەرکەوتوو نابێت.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا دوای نەشتەرگەری دووبارە دەبێتەوە؟",
          a: "دووبارەبوونەوە بەپێی تەکنیک و چاودێری دواوەیە — رێکخستنی موو و پاکی تایبەتن. هەڵبژاردنی رەفتاری گونجاو بۆ شێوازی تۆ و شوێنکەوتنی پلانی برینەکە ئەوەیە لێی دووری دەکات.",
        },
        {
          q: "ئایا بۆ هەموو دانانەوەیەک نەشتەرگەریم پێویستە؟",
          a: "نەخێر — دانانەوەی توندەکان بە دەردەکردن و دەرمان چارەسەر دەکرێن، و رەفتاری کۆتایی کاتێک ناوچەکە ئارامە پلان دەکرێت. خێراکردنی نەشتەرگەری لە بافتی التهاباودا کەم جار بڕیاری راستە.",
        },
        {
          q: "چاکبوونەوە چەند دەخایەنێت؟",
          a: "لە چەند رۆژێکەوە تا چەند هەفتە بەپێی تەکنیک — نەشتەرگەرەکەت دەبێت پێت بڵێت کامی گونجایتە و چارەسەری برینەکەی چی دەوێت.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "دانانەوەی دووبارەبوونەوە شایانی پلانی کۆتایین",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C4 · thyroid recovery ──
  {
    slug: "thyroid-surgery-recovery",
    publishedOn: "2026-12-15",
    service: "thyroid",
    en: {
      metaTitle: "Thyroid Surgery Recovery: Voice, Calcium, and the First Weeks",
      metaDescription:
        "Recovery after thyroid surgery centres on two things — the voice nerve and calcium. Understand both, plus the first weeks and scar care. From Dr. Harman's practice in Erbil.",
      title: "Thyroid surgery recovery — the two things that matter most",
      dek: "After thyroid surgery, most questions are about two things: the voice and the calcium. Here is why, and what the first weeks look like.",
      sections: [
        {
          h2: "Why the voice is watched closely",
          paras: [
            "The nerve that moves the voice box runs right behind the thyroid. Protecting it is the central technical concern of every thyroid operation — experienced surgeons work with a deliberate, nerve-aware technique and tell you honestly what your specific risks are.",
            "Hoarseness in the first days is common and usually temporary (tubes, swelling, positioning). Persisting change is rare — and it is exactly why voice and calcium are reviewed at every follow-up visit.",
          ],
        },
        {
          h2: "Why calcium is checked",
          paras: [
            "The small parathyroid glands — the calcium-regulating glands — sit on the thyroid and share part of their blood supply. After surgery, calcium can dip: tingling around the mouth or fingertips is the signal to report. Most dips are temporary and managed with calcium and vitamin D tablets.",
            "Your discharge plan should include which calcium tablets to take, for how long, and which symptoms mean a blood test. That written plan matters more than any general reassurance.",
          ],
        },
        {
          h2: "The first weeks and the scar",
          paras: [
            "Most patients go home the next day or the same day, resume light activity quickly, and attend a wound check. Scar care — sun protection, massage once healed — gives the long-term cosmetic result; the incision line is planned to sit in a skin crease.",
            "Follow-up covers the voice, calcium, the pathology report, and medication decisions where relevant. Keep every appointment — the thyroid plan continues after the wound heals.",
          ],
        },
      ],
      faqs: [
        {
          q: "Will my voice change after thyroid surgery?",
          a: "Temporary hoarseness is common in the first days and usually settles. Permanent change is rare, and nerve-aware technique plus honest risk counselling are what keep it rare.",
        },
        {
          q: "Why do I need calcium tablets?",
          a: "Because the calcium-regulating glands beside the thyroid can be stunned by surgery. The tablets bridge that period; tingling is the symptom to report, and the plan is written at discharge.",
        },
        {
          q: "How long until I am back to normal?",
          a: "Light activity within days, full activity over weeks depending on the operation. Your surgeon gives the timeline for your specific case at discharge.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "Thyroid questions deserve a calm, direct answer",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "تعافي جراحة الغدة الدرقية: الصوت والكالسيوم والأسابيع الأولى",
      metaDescription:
        "التعافي بعد جراحة الدرقية يتركز على أمرين — عصب الصوت والكالسيوم. افهمهما، مع الأسابيع الأولى والعناية بالندبة. من ممارسة د. هرمان في أربيل.",
      title: "تعافي جراحة الدرقية — أهم أمرين",
      dek: "بعد جراحة الدرقية، معظم الأسئلة عن أمرين: الصوت والكالسيوم. إليك السبب، وكيف تبدو الأسابيع الأولى.",
      sections: [
        {
          h2: "لماذا يُراقب الصوت بدقة",
          paras: [
            "العصب الذي يحرك الحنجرة يمر خلف الدرقية مباشرة. حمايته هو الاهتمام الفني المركزي لكل عملية درقية — الجراحون المتمرسون يعملون بتقنية واعية بالعصب ويقولون بصدق ما هي مخاطرك المحددة.",
            "بحة الصوت في الأيام الأولى شائعة وعادة مؤقتة (أنابيب، تورم، وضعية). التغير المستمر نادر — ولهذا بالضبط يُراجع الصوت والكالسيوم في كل زيارة متابعة.",
          ],
        },
        {
          h2: "لماذا يُفحص الكالسيوم",
          paras: [
            "الغدد الجارات الدرقية الصغيرة — الغدد المنظمة للكالسيوم — تقع على الدرقية وتشارك جزءاً من إمدادها الدموي. بعد الجراحة قد ينخفض الكالسيوم: الخدر حول الفم أو أطراف الأصابع هو الإشارة التي تُبلَّغ. معظم الانخفاضات مؤقتة وتُدار بأقراص الكالسيوم وفيتامين د.",
            "يجب أن تشمل خطة الخروج أي أقراص كالسيوم تأخذها، ولمدة، وأي أعراض تعني تحليل دم. تلك الخطة المكتوبة أهم من أي طمأنة عامة.",
          ],
        },
        {
          h2: "الأسابيع الأولى والندبة",
          paras: [
            "معظم المرضى يذهبون إلى المنزل في اليوم التالي أو ذاته، يستأنفون النشاط الخفيف بسرعة، ويحضران فحص الجرح. العناية بالندبة — الحماية من الشمس، التدليك بعد الالتئام — تعطي النتيجة التجميلية طويلة المدى؛ خط الشق يُخطط ليقع في ثنية الجلد.",
            "المتابعة تشمل الصوت والكالسيوم وتقرير الأمراض وقرارات الدواء عند الصلة. التزم بكل موعد — خطة الدرقية تستمر بعد التئام الجرح.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يتغير صوتي بعد جراحة الدرقية؟",
          a: "البحة المؤقتة شائعة في الأيام الأولى وعادة تهدأ. التغير الدائم نادر، والتقنية الواعية بالعصب مع المشورة الصادقة هي ما تبقيه نادراً.",
        },
        {
          q: "لماذا أحتاج أقراص الكالسيوم؟",
          a: "لأن الغدد المنظمة للكالسيوم بجانب الدرقية قد تُصاب بارتجاج من الجراحة. الأقراص تجسر تلك الفترة؛ الخدر هو العلامة التي تُبلَّغ، والخطة تُكتب عند الخروج.",
        },
        {
          q: "متى أعود لطبيعتي؟",
          a: "نشاط خفيف خلال أيام، نشاط كامل على أسابيع حسب العملية. جراحك يعطيك الجدول الزمني لحالتك عند الخروج.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "أسئلة الدرقية تستحق إجابة هادئة ومباشرة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "چاکبوونەوەی نەشتەرگەری رژێنی دەرەقی: دەنگ، کالسیۆم، و هەفتە یەکەمەکان",
      metaDescription:
        "چاکبوونەوەی دوای نەشتەرگەری رژێنی دەرەقی لەسەر دوو شت دادەنرێت — رگەی دەنگ و کالسیۆم. هەردووک تێبگە، لەگەڵ هەفتە یەکەمەکان و چاودێری برین. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "چاکبوونەوەی نەشتەرگەری رژێنی دەرەقی — ئەو دوو شتانەی زیاتر گرنگن",
      dek: "دوای نەشتەرگەری رژێنی دەرەقی، زۆربەی پرسیارەکان سەبارەت بە دوو شتن: دەنگ و کالسیۆم. هۆکارەکە و ئەوەی هەفتە یەکەمەکان چۆنن.",
      sections: [
        {
          h2: "بۆچی دەنگ بە وردی چاودێری دەکرێت",
          paras: [
            "ئەو رگەیەی دەنگ دەجوڵێت راستەوخۆ لە پشتی رژێنی دەرەقیدایە. پاراستنی ئەوە سەرەکیترین نیگەرانی تەکنیکی هەر نەشتەرگەرییەکی رژێنی دەرەقییە — نەشتەرگەرە شارەزاکان بە تەکنیکێکی ئاگاداری رگە کاردەکەن و بە راستی دەڵێن ئەو هەڕەشە تایبەتانەی تۆ چین.",
            "دەنگی دۆرەوە لە رۆژە یەکەمەکاندا باوە و زۆرجار کاتییە (تیوب، گۆشکردنەوە، شوێن). گۆڕانکاری بەردەوام نایابە — و بۆیە تەنها دەنگ و کالسیۆم لە هەر سەردانی شوێنکەوتنێکدا پێداچوونەوە دەکرێن.",
          ],
        },
        {
          h2: "بۆچی کالسیۆم پشکنین دەکرێت",
          paras: [
            "رژێنەکانی رێکخەری کالسیۆمی بچووکەکان لەسەر رژێنی دەرەقیدان و بەشێک لە خوێنیان لەگەڵ ئەو هاوبەشن. دوای نەشتەرگەری، کالسیۆم دەتوانێت دابکەوێت: سووزە لە دەوروبەری دەم یان ئەنگۆتان ئەوە نیشانەیە کە دەبێت راپۆرت بکرێت. زۆربەی دابکەوتنەکان کاتین و بە تابلێتی کالسیۆم و vitamin D رێبەری دەکرێن.",
            "پلانی دەرچوونەکەت دەبێت لەخۆ بگرێت کام تابلێتی کالسیۆم بخۆیت، چەند ماوە، و کام نیشانە واتای تاقیکردنەوەی خوێنە. ئەو پلانی نووسراوە زیاتر لە هەر ئارامکردنەوەی گشتییەک گرنگە.",
          ],
        },
        {
          h2: "هەفتە یەکەمەکان و برینەکە",
          paras: [
            "زۆربەی نەخۆشان رۆژی داهاتوو یان هەمان رۆژ دەچنە ماڵەوە، چالاکی سووک بە خێرایی دەست پێدەکەن، و لە پشکنینی برین شرکت دەکەن. چاودێری برین — پاراستن لە تیشکی خۆر، ماساژ دوای چاکبوونەوە — ئەنجامی ئاسایی درێژخایەن دەدات؛ هێڵی برینەکە بۆ ئەوەی لە شکستی پێستدا دابنرێت پلان دەکرێت.",
            "شوێنکەوتنەکە دەنگ، کالسیۆم، راپۆرتی نەخۆشی، و بڕیارەکانی دەرمان لە کاتی پەیوەندیدا دەپۆشێت. لە هەر چاوپێکەوتنێک پابەند بە — پلانی رژێنی دەرەقی دوای چاکبوونەوەی برینەکە بەردەوامە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا دەنگم دەگۆڕێت دوای نەشتەرگەری رژێنی دەرەقی؟",
          a: "دەنگی دۆرەوەی کاتی لە رۆژە یەکەمەکاندا باوە و زۆرجار ئارام دەبێتەوە. گۆڕانکاری بەردەوام نایابە، و تەکنیکی ئاگاداری رگە لەگەڵ راوێژی راستەقینەی هەڕەشە ئەوەیە نایابی دەهێڵێتەوە.",
        },
        {
          q: "بۆچی تابلێتی کالسیۆم پێویستم پێیەتی؟",
          a: "چونکە رژێنەکانی رێکخەری کالسیۆمی لە تێکەڵی رژێنی دەرەقیدا دەتوانن لە نەشتەرگەریدا سەرگیژ بن. تابلێتەکان ئەو ماوەیە دەپێکەن؛ سووزە ئەو نیشانەیە کە دەبێت راپۆرت بکرێت، و پلانەکە لە کاتی دەرچووندا دەنووسرێت.",
        },
        {
          q: "کەی دەگەڕێمەوە بۆ ئاسایی؟",
          a: "چالاکی سووک لە ماوەی چەند رۆژێکدا، چالاکی تەواو لە ماوەی چەند هەفتەیەکدا بەپێی نەشتەرگەرییەکە. نەشتەرگەرەکەت کاتی تایبەتی دۆخی تۆ پێت دەدات لە کاتی دەرچووندا.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "پرسیارەکانی رژێنی دەرەقی شایانی وەڵامی ئارام و راستن",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C5 · gallstones ──
  {
    slug: "gallstones-symptoms-and-diet",
    publishedOn: "2026-12-15",
    service: "gallbladder",
    en: {
      metaTitle: "Gallstones: Symptoms, Diet, and What Actually Helps",
      metaDescription:
        "Gallstones and diet have a complicated relationship — diet triggers attacks but does not dissolve stones. Understand the symptoms, the honest dietary advice, and when surgery is the answer. From Dr. Harman's practice in Erbil.",
      title: "Gallstones, diet, and the honest version of both",
      dek: "Diet advice for gallstones is everywhere — and most of it either overpromises or oversimplifies. Here is the honest version.",
      sections: [
        {
          h2: "How gallstones make themselves known",
          paras: [
            "Most gallstones are found by accident and never cause trouble. The ones that do announce themselves: fatty-meal-triggered pain in the right upper abdomen, pain that builds and lasts hours, nausea, and — when a stone blocks a duct — jaundice, pale stools, dark urine or fever.",
            "The classic attack has a pattern: pain after fatty food, peaking and easing over hours. Recognising the pattern is what separates 'gallstones' from 'stomach pain' in the assessment.",
          ],
        },
        {
          h2: "Diet: what it can and cannot do",
          paras: [
            "Diet can trigger attacks — fatty, fried and heavy meals are the classic triggers — and reducing them genuinely reduces attacks. What diet cannot do is dissolve established gallstones or make them disappear. Claims that specific foods 'flush' the gallbladder are not supported.",
            "The sensible pattern: smaller regular meals, less fried fat, steady weight (crash dieting itself provokes stones), and hydration. This is real symptom control — it is just not a cure.",
          ],
        },
        {
          h2: "When surgery is the actual answer",
          paras: [
            "When stones cause repeated attacks, inflammation, pancreatitis or duct blockage, keyhole removal of the gallbladder is the definitive treatment — diet cannot substitute for it at that point. The gallbladder is a storage organ; living without it is normal and well-studied.",
            "Silent stones stay under observation with safety-net advice — including which symptoms change the plan to urgent.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can gallstones be dissolved with diet or herbs?",
          a: "Established stones do not dissolve with food or herbal remedies — and unproven 'flush' regimens can provoke attacks. Diet controls symptoms; surgery removes the problem when it is symptomatic.",
        },
        {
          q: "What foods trigger gallbladder attacks?",
          a: "Fatty, fried and heavy meals are the classic triggers. Smaller regular meals reduce attacks genuinely — that part of the diet advice really works.",
        },
        {
          q: "Do I need surgery if my stones were found by accident?",
          a: "Not automatically — silent stones are usually observed with clear safety-net advice. Your specific features and symptoms decide; the assessment explains which group you are in.",
        },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "Attacks that keep returning deserve a real plan",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "حصيات المرارة: الأعراض والحمية وما يساعد فعلاً",
      metaDescription:
        "الحصيات والحمية علاقة معقدة — الحمية تُحفّز النوبات لكنها لا تذيب الحصيات. افهم الأعراض والنصيحة الغذائية الصادقة، ومتى تكون الجراحة الجواب. من ممارسة د. هرمان في أربيل.",
      title: "حصيات المرارة والحمية — النسخة الصادقة من كليهما",
      dek: "نصائح الحمية للحصيات موجودة في كل مكان — ومعظمها إما يَعِد أكثر من اللازم أو يُبسّط أكثر من اللازم. هذه النسخة الصادقة.",
      sections: [
        {
          h2: "كيف تُعلن الحصيات عن نفسها",
          paras: [
            "معظم حصيات المرارة تُكتشف بالصدفة ولا تسبب مشكلات أبداً. التي تفعل تُعلن عن نفسها: ألم أعلى البطن الأيمن يُحفّزه الطعام الدهني، ألم يتصاعد وساعات، غثيان، وعندما تسد حصاة قناة — يرقان، براز فاتح، بول داكن أو حمى.",
            "النوبة الكلاسيكية لها نمط: ألم بعد الدهون، يتصاعد ويخف على ساعات. تمييز النمط هو ما يفصل «حصيات المرارة» عن «ألم المعدة» في التقييم.",
          ],
        },
        {
          h2: "الحمية: ما تفعله وما لا تفعله",
          paras: [
            "الحمية يمكن أن تُحفّز النوبات — الدهون والمقلية والوجبات الثقيلة هي المحفزات الكلاسيكية — وتقليلها يقلل النوبات فعلاً. ما لا تستطيعه الحمية هو إذابة الحصيات الراسخة أو إختفاؤها. ادعاءات أن أطعمة محددة «تغسل» المرارة غير مدعومة.",
            "النمط الحصيف: وجبات صغيرة منتظمة، دهون مقلية أقل، وزن ثابت (الحميات القاسية تُثير الحصيات نفسها)، وترطيب. هذا تحكم حقيقي بالأعراض — ليس علاجاً.",
          ],
        },
        {
          h2: "متى تكون الجراحة الجواب الفعلي",
          paras: [
            "عندما تسبب الحصيات نوبات متكررة، التهاب، التهاب بنكرياس أو انسداد قناة، إزالة المرارة بالمنظار هو العلاج النهائي — الحمية لا يمكن أن تحل محله عند تلك النقطة. المرارة عضو تخزين؛ العيش بدونها طبيعي ومدروس جيداً.",
            "الحصيات الصامتة تبقى تحت المراقبة بنصائح أمان — بما فيها العلامات التي تغيّر الخطة إلى عاجلة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تذاب حصيات المرارة بالحمية أو الأعشاب؟",
          a: "الحصيات الراسخة لا تذوب بالطعام أو العلاجات العشبية — وأنظمة «الغسل» غير المثبتة قد تُثير النوبات. الحمية تتحكم بالأعراض؛ الجراحة تزيل المشكلة عند وجود أعراض.",
        },
        {
          q: "ما الأطعمة التي تُحفّز نوبات المرارة؟",
          a: "الدهون والمقلية والوجبات الثقيلة هي المحفزات الكلاسيكية. الوجبات الصغيرة المنتظمة تقلل النوبات فعلاً — هذا الجزء من نصيحة الحمية يعمل حقاً.",
        },
        {
          q: "هل أحتاج جراحة إذا اكتشفت حصياتي بالصدفة؟",
          a: "ليس تلقائياً — الحصيات الصامتة عادة تُراقَب بنصائح أمان واضحة. ملامحك وأعراضك المحددة تقرر؛ التقييم يشرح أي مجموعة أنت فيها.",
        },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "نوبات متكررة تستحق خطة حقيقية",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "بەردی زەرداو: نیشانەکان، رێژخواردن، و ئەوەی بەڕاستی یارمەتی دەدات",
      metaDescription:
        "بەردی زەرداو و رێژخواردن پەیوەندییەکی ئاڵۆزن — رێژخواردن هێشکی دەکات بەڵام بەردەکان ناتەکێت. نیشانەکان، راوێژی راستەقینەی خواردن، و کەی نەشتەرگەری وەڵامەکە تێبگە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "بەردی زەرداو و رێژخواردن — وەڵامی راستەقینەی هەردووک",
      dek: "راوێژی خواردن بۆ بەردی زەرداو لە هەموو شوێنێکە — و زۆربەی یان زیاتر لە تێپەڕی وەڵام دەدەن یان زۆر سادەی دەکەنەوە. ئەمە وەڵامی راستەقینەیە.",
      sections: [
        {
          h2: "بەردی زەرداو چۆن خۆی نیشان دەدات",
          paras: [
            "زۆربەی بەردی زەرداو بە راستەوخۆ دەدۆزرێنەوە و هەرگیز کێشە دروست ناکەن. ئەوەی دەیکەن خۆیان نیشان دەدەن: ژانی سەرەوەی ناو سکی راست لەسەر خواردنە چەورەوە، ژانیەک کە گەشە دەکات و چەند کاتژمێر دەخایەنێت، سەرگیژان، و — کاتێک بەردێک بۆریەک دەدات — زەردبوونی چاو یان پێست، پیسایی رەنگ کال، میزی رەنگ تۆخ یان تا.",
            "هێشکی کلاسیکی شێوازێکی هەیە: ژانی دوای خواردنی چەور، لە چەند کاتژمێردا بەرز دەبێت و ئارام دەبێتەوە. ناسینەوەی ئەو شێوازە ئەوەیە کە «بەردی زەرداو» لە «ژانی گەدە» لە هەڵسەنگاندنەکەدا جیا دەکاتەوە.",
          ],
        },
        {
          h2: "رێژخواردن: ئەوەی دەیکات و ئەوەی ناکات",
          paras: [
            "رێژخواردن دەتوانێت هێشک دروست بکات — خواردنی چەور و سوورکراو و قورس ئەو محرکانە کلاسیکانە — و کەمکردنەوەیان بەڕاستی هێشک کەم دەکات. ئەوەی رێژخواردن ناکات ئەوەیە بەردە دامەزراوەکان دەکات یان لادەبات. بەڵگەی ئەوەی خواردنە تایبەتەکان تورەگە «دەشۆن» پشتگیری ناکرێن.",
            "شێوازی بیرکراو: خواردنە بچووکە رێکخراوەکان، چەوری سوورکراو کەمتر، وزنی وەستاو (ژێربردنی خێرای وزن خۆی بەرد دروست دەکات)، و ئاوخواردن. ئەمە رێکخستنی راستەقینەی نیشانەکانە — تەنها چارەسەر نییە.",
          ],
        },
        {
          h2: "کەی نەشتەرگەری وەڵامی راستەقینەیە",
          paras: [
            "کاتێک بەردەکان هێشکی دووبارە دروست دەکەن، التهاب، التهابی مێدەپێ یان ئاستنگی بۆری، لابردنی تورەگە بە کلیلچی چارەسەری کۆتایییە — رێژخواردن ناتوانێت لەو خاڵەدا جێگای بکاتەوە. تورەگە ئەندامێکی هەڵگرتنە؛ ژیان بێ ئەوە ئاسایییە و بە باشی لێکۆڵینەوە کراوە.",
            "بەردە بێ نیشانەکان لە ژێر چاودێریدا دەمێننەوە لەگەڵ راوێژی پاراستن — لەوانەوە ئەو نیشانانەی پلانەکە دەگۆڕن بۆ خێرا.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا بەردی زەرداو بە رێژخواردن یان رووەکان دەکەوێتەوە؟",
          a: "بەردە دامەزراوەکان بە خواردن یان چارەسەری رووەکان ناکەوێنەوە — و ئەو رێنمایی «شۆنان»ی سەلمەنراوانە دەتوانن هێشک دروست بکەن. رێژخواردن نیشانەکان رێک دەخات؛ نەشتەرگەری کێشەکە لادەبات کاتێک نیشانە هەیە.",
        },
        {
          q: "کام خواردنەکان هێشکی تورەگە دروست دەکەن؟",
          a: "خواردنی چەور و سوورکراو و قورس ئەو محرکانە کلاسیکانە. خواردنە بچووکە رێکخراوەکان بەڕاستی هێشک کەم دەکەن — ئەو بەشەی راوێژی خواردنەکە بەڕاستی کاردەکات.",
        },
        {
          q: "ئایا نەشتەرگەریم پێویستە ئەگەر بەردەکانم بە راستەوخۆ دۆزرایەوە؟",
          a: "بە بەردەوامی نەخێر — بەردە بێ نیشانەکان زۆرجار لەژێر چاودێریدا دەمێننەوە لەگەڵ راوێژی روونی پاراستن. تایبەتمەندی و نیشانەکانت دیاری دەکەن؛ هەڵسەنگاندنەکە روون دەکاتەوە کام کۆمەڵت تێدایە.",
        },
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "هێشکە دووبارەکان شایانی پلانی راستەقینەن",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C6 · what is keyhole surgery ──
  {
    slug: "what-is-keyhole-surgery",
    publishedOn: "2026-12-15",
    service: "laparoscopy",
    en: {
      metaTitle: "What Is Keyhole (Laparoscopic) Surgery? A Plain-Language Guide",
      metaDescription:
        "Keyhole surgery means operating through tiny incisions with a camera — with real benefits and real limits. Understand how it works, why conversion to open is a safety decision, and what recovery is like. From Dr. Harman's practice in Erbil.",
      title: "Keyhole surgery — what it really means",
      dek: "Everyone asks for 'the keyhole operation'. Here is what the term actually covers — including the part nobody advertises: conversion.",
      sections: [
        {
          h2: "How keyhole surgery works",
          paras: [
            "In laparoscopic (keyhole) surgery, small incisions admit a camera and slender instruments; the surgeon works watching a screen, with carbon dioxide creating working space inside the abdomen. The incisions are millimetres, not centimetres — that is where the recovery advantage comes from.",
            "It is used for gallbladder, hernia, appendix, reflux and many cancer operations — and the list grows as evidence grows. The technique follows the evidence and your anatomy, not the marketing.",
          ],
        },
        {
          h2: "Conversion is a safety decision, not a failure",
          paras: [
            "Sometimes the operation is completed open instead — 'conversion'. This happens when anatomy is unclear, inflammation is severe, bleeding needs open control, or safety simply demands it. Converting is what a careful surgeon does to protect the patient; it is documented and explained, not hidden.",
            "A surgeon who never converts either selects extremely narrowly or does not recognise when to stop. Ask about conversion rates and the reasoning — the honest answer includes it.",
          ],
        },
        {
          h2: "Recovery and limits",
          paras: [
            "Typical benefits: less pain, shorter hospital stay, faster return to eating and work, smaller scars. Limits exist too: some conditions and some bodies are better served open, and every operation carries its own risks explained at consent.",
            "Recovery is individual — but the pattern after keyhole surgery is consistently quicker than after open surgery for the same condition.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is keyhole surgery always better than open?",
          a: "No — it is better where evidence and anatomy support it. Open surgery remains the right tool in specific situations; the choice should be explained, not assumed.",
        },
        {
          q: "What does 'converted to open' mean?",
          a: "The operation was completed through a larger incision because safety required it. It is a protective decision made during surgery — recognised practice, explained afterwards.",
        },
        {
          q: "Is the gallbladder operation always keyhole?",
          a: "It is planned keyhole in nearly all cases, with a small planned-open group based on your specific features. The plan and its fallback are discussed before surgery.",
        },
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "Want to know which approach fits your case?",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "ما هي جراحة المنظار (التنظيرية)؟ دليل بلغة بسيطة",
      metaDescription:
        "جراحة المنظار تعني العمل عبر شقوق صغيرة بكاميرا — مع فوائد حقيقية وحدود حقيقية. تعرّف على كيفية عملها، ولماذا التحويل إلى المفتوح قرار سلامة، وكيف يبدو التعافي. من ممارسة د. هرمان في أربيل.",
      title: "جراحة المنظار — ماذا تعني فعلاً",
      dek: "الجميع يسأل عن «عملية المنظار». إليك ما يغطيه المصطلح فعلاً — بما فيها الجزء الذي لا يُعلن عنه أحد: التحويل.",
      sections: [
        {
          h2: "كيف تعمل جراحة المنظار",
          paras: [
            "في الجراحة التنظيرية (المنظار)، تسمح الشقوق الصغيرة بدخول كاميرا وأدوات نحيلة؛ الجراح يعمل متابعاً شاشة، مع ثاني أكسيد الكربون يخلق مساحة عمل داخل البطن. الشقوق مليمترات لا سنتيمترات — ومن هناك يأتي ميزة التعافي.",
            "تُستخدم للمرارة، الفتق، الزائدة، الارتجاع وعمليات الأورام الكثيرة — والقائمة تنمو مع نمو الأدلة. التقنية تتبع الأدلة وتشريحك، لا التسويق.",
          ],
        },
        {
          h2: "التحويل قرار سلامة لا فشل",
          paras: [
            "أحياناً تُكمل العملية مفتوحة بدلاً من ذلك — «التحويل». يحدث عندما يكون التشريح غير واضح، أو الالتهاب شديداً، أو النزف يحتاج تحكماً مفتوحاً، أو السلامة تطلبه ببساطة. التحويل ما يفعله الجراح الحريص لحماية المريض؛ يُوثَّق ويُشرح، لا يُخفى.",
            "جراح لا يحول أبداً إما يختار بانتقائية شديدة أو لا يتعرف متى يتوقف. اسأل عن معدلات التحويل والمنطق — الإجابة الصادقة تشمله.",
          ],
        },
        {
          h2: "التعافي والحدود",
          paras: [
            "الفوائد المعتادة: ألم أقل، إقامة أقصر، عودة أسرع للأكل والعمل، ندبات أصغر. هناك حدود أيضاً: بعض الحالات وبعض الأجساد تُخدَم أفضل مفتوحة، وكل عملية تحمل مخاطرها المشروحة عند الموافقة.",
            "التعافي فردي — لكن النمط بعد المنظار أسرع باستمرار من المفتوحة للحالة نفسها.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل المنظار دائماً أفضل من المفتوح؟",
          a: "لا — أفضل حيث تدعمه الأدلة والتشريح. الجراحة المفتوحة تبقى الأداة الصحيحة في مواقف محددة؛ يجب شرح الاختيار لا افتراضه.",
        },
        {
          q: "ماذا يعني «تحويل إلى مفتوح»؟",
          a: "أُكملت العملية عبر شق أكبر لأن السلامة اقتضتها. إنه قرار حمايتي يُتخذ أثناء الجراحة — ممارسة معترف بها، تُشرح بعد ذلك.",
        },
        {
          q: "هل عملية المرارة دائماً بالمنظار؟",
          a: "تُخطط بالمنظار في gần كل الحالات، مع مجموعة مخططة-مفتوحة صغيرة حسب ملامحك. الخطة وبدائلها تُناقش قبل الجراحة.",
        },
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "تريد معرفة أي نهج يناسب حالتك؟",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "نەشتەرگەری کلیلچی (لاپرۆسکۆپ) چییە؟ رێنمایییەکی بە زمانی سادە",
      metaDescription:
        "نەشتەرگەری کلیلچی واتای کارکردن بە برینی بچووک و کامێراوە — لەگەڵ سوودی راستەقینە و سنووری راستەقینە. چۆن کاردەکات، بۆچی گۆڕینەوە بۆ کراوە بڕیاری پاراستنە، و چاکبوونەوە چۆنە تێبگە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "نەشتەرگەری کلیلچی — بەڕاستی چی واتای",
      dek: "هەموو کەس دەڵێت «نەشتەرگەرییە کلیلچییەکە». ئەمە ئەو بەشەیەی ناوەڕۆکەکە بەڕاستی دەیپۆشێت — لەوانەوە ئەو بەشەی هیچ کەس ریکلامی ناکات: گۆڕینەوە.",
      sections: [
        {
          h2: "نەشتەرگەری کلیلچی چۆن کاردەکات",
          paras: [
            "لە نەشتەرگەری لاپرۆسکۆپ (کلیلچیدا)، برینە بچوووەکان کامێرا و ئامرازی باریک دەهێننە ناو؛ نەشتەرگەرەکە بە سەیری شاشەیەک کاردەکات، لەگەڵ کاربن دایئۆکساید کە شوێنی کار لە ناو سک دروست دەکات. برینەکان میلیمەترن، نە سێنتیمەتر — لەوێوە سوودی چاکبوونەوە دێتەوە.",
            "بۆ تورەگە، فتق، زائدە، گەرانەوەی ترشەلۆکی گەدە و زۆر نەشتەرگەری شێرپەنجە بەکاردێت — و لیستەکە لەگەڵ گەشەی بەڵگە گەشە دەکات. تەکنیکەکە شوێنی بەڵگە و نەخۆشی تۆ دەکەوێت، نە ریکلامەکە.",
          ],
        },
        {
          h2: "گۆڕینەوە بڕیاری پاراستنە، نە سەرکەوتنی نەبوون",
          paras: [
            "هەندێک جار نەشتەرگەرییەکە بە کراوە تەواو دەکرێت — «گۆڕینەوە». ئەوە روودەدات کاتێک نەخۆشی روون نییە، التهاب توندە، خوێنڕەکەن پێویستی بە رێکخستنی کراوە هەیە، یان پاراستن بە سادەیی دەیوێت. گۆڕینەوە ئەوەیە نەشتەرگەرە وردەبین دەیکات بۆ پاراستنی نەخۆش؛ تۆمار دەکرێت و روون دەکرێتەوە، نە شاردەکرێتەوە.",
            "نەشتەرگەرێک کە هەرگیز ناگۆڕێتەوە یان بە هەڵبژاردنی زۆر تایبەت کاردەکات یان نەیزانێت کەی بوەستێت. لەسەر ئاستی گۆڕینەوە و بیرۆکەکە بپرسە — وەڵامی راستەقینە لەخۆی دەگرێت.",
          ],
        },
        {
          h2: "چاکبوونەوە و سنوورەکان",
          paras: [
            "سوودە ئاساییەکان: ئاگری کەمتر، ماوەی نەخۆشخانەی کورتتر، گەڕانەوەی خێراتر بۆ خواردن و کار، برینی بچووکتر. سنوورش هەیە: هەندێک دۆخ و هەندێان لەش باشتر لە رێگای کراوەوە خزمەت دەکرێن، و هەر نەشتەرگەرییەک هەڕەشە تایبەتی خۆی هەیە کە لە کاتی رەزامەندیدا روون دەکرێتەوە.",
            "چاکبوونەوە تایبەتییە — بەڵام شێوازەکەی دوای کلیلچی بەردەوام خێراترە لە کراوە بۆ هەمان دۆخ.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا نەشتەرگەری کلیلچی هەمیشە باوترە لە کراوە؟",
          a: "نەخێر — باوترە لەوانەی بەڵگە و نەخۆشی پشتگیری بکەن. نەشتەرگەری کراوە ئامرازی راست دەمێنێتەوە لە دۆخی دیاریکراودا؛ هەڵبژاردنەکە دەبێت روون بکرێتەوە، نە ئەوەی بکرێتە هەڵسەنگاندن.",
        },
        {
          q: "«گۆڕینەوە بۆ کراوە» چی واتای؟",
          a: "نەشتەرگەرییەکە بە برینێکی گەورەتر تەواو بووە چونکە پاراستن پێویستی پێی بوو. بڕیاری پاراستنییە کە لە کاتی نەشتەرگەریدا دەکرێت — رەفتاری ناسراو، دوای کات روون دەکرێتەوە.",
        },
        {
          q: "ئایا نەشتەرگەری تورەگە هەمیشە کلیلچییە؟",
          a: "تەنها لە نزیکەی هەموو دۆخێکدا کلیلچی پلان دەکرێت، لەگەڵ کۆمەڵێکی کراوەی پلانکراوی بچووک بەپێی تایبەتمەندییەکانت. پلانەکە و گەڕانەوەکەی پێش نەشتەرگەری گفتوگۆ دەکرێن.",
        },
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "دەتەوێت بزانیت کام رێگا گونجای دۆخی تۆیە؟",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C7 · parathyroid ──
  {
    slug: "parathyroid-surgery-and-calcium",
    publishedOn: "2026-12-15",
    service: "thyroid",
    en: {
      metaTitle: "Parathyroid Glands and Calcium: When Surgery Is the Answer",
      metaDescription:
        "The parathyroid glands — beside the thyroid — regulate calcium. When one goes overactive, surgery is a small, targeted procedure with a high cure rate. From Dr. Harman's practice in Erbil.",
      title: "Parathyroid glands — the calcium regulators, explained",
      dek: "Four tiny glands beside the thyroid control your calcium. When one misbehaves, the fix is surprisingly small — and the assessment is very specific.",
      sections: [
        {
          h2: "What the parathyroid glands do",
          paras: [
            "The parathyroid glands — the calcium-regulating glands — sit behind the thyroid, usually four of them. They read your blood calcium minute by minute and adjust it with a single hormone. When one becomes overactive, calcium rises — quietly, over years.",
            "The classic pattern is found by accident: high calcium on a routine blood test, repeated and confirmed. Symptoms — if any — are subtle: tiredness, kidney stones, bone aches, poor concentration, constipation.",
          ],
        },
        {
          h2: "The assessment is very specific",
          paras: [
            "The diagnosis chain: repeated high calcium with an inappropriately high parathyroid hormone, kidney and vitamin-D checks, bone assessment, and localisation imaging to find the overactive gland before surgery.",
            "This is one of the few endocrine problems where surgery cures — when the imaging and biochemistry agree and a single gland is the culprit, targeted removal is the standard answer.",
          ],
        },
        {
          h2: "The operation and after",
          paras: [
            "The operation is a small, focused incision, often same-day, removing only the overactive gland with the calcium-regulating glands that are healthy left alone. Experienced hands keep the voice nerve and the remaining glands safe — the same principles as thyroid surgery.",
            "Afterwards calcium is watched closely — hungry-bone syndrome is expected and managed — and the cure is measured by a normal calcium on follow-up. Your surgeon should give you those numbers at the first review.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does high calcium always mean parathyroid surgery?",
          a: "No — high calcium has other causes that are excluded first. When the diagnosis is confirmed parathyroid overactivity and the gland is localised, surgery is the curative answer.",
        },
        {
          q: "Is parathyroid surgery a big operation?",
          a: "It is small and targeted — a focused incision, often day-case — but it is endocrine surgery: precision matters more than incision size, which is why experience counts.",
        },
        {
          q: "What happens to my calcium after surgery?",
          a: "It is watched closely for days — dips are expected and managed with calcium and vitamin D — and the long-term cure is confirmed by normal calcium at follow-up.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "High calcium deserves a clear pathway",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your blood-test history.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الغدد الجارات الدرقية والكالسيوم: متى تكون الجراحة الجواب",
      metaDescription:
        "الغدد الجارات الدرقية — بجانب الدرقية — تنظم الكالسيوم. عندما تفرط إحداها، الجراحة إجراء صغير وموجه مع نسبة شفاء عالية. من ممارسة د. هرمان في أربيل.",
      title: "الغدد الجارات الدرقية — منظمة الكالسيوم، مشروحة",
      dek: "أربع غدد صغيرة بجانب الدرقية تتحكم بالكالسيوم. عندما تخطئ إحداها، الإصلاح صغير مفاجئ — والتقييم محدد جداً.",
      sections: [
        {
          h2: "ماذا تفعل الغدد الجارات الدرقية",
          paras: [
            "الغدد الجارات الدرقية — الغدد المنظمة للكالسيوم — تقع خلف الدرقية، عادة أربع. تقرأ كالسيوم الدم دقيقة بدقيقة وتعدّله بهرمون واحد. عندما تفرط إحداها، يرتفع الكالسيوم — بهدوء، على سنوات.",
            "النمط الكلاسيكي يُكتشف بالصدفة: كالسيوم مرتفع في تحليل دم روتيني، يُكرر ويُؤكد. الأعراض — إن وُجدت — خفية: إرهاق، حصوات كلية، آلام عظمية، ضعف تركيز، إمساك.",
          ],
        },
        {
          h2: "التقييم محدد جداً",
          paras: [
            "سلسلة التشخيص: كالسيوم مرتفع متكرر مع هرمون جارات درقي مرتفع بشكل غير لائق، فحوصات الكبد والفيتامين د، تقييم العظم، وتصوير موضعي لإيجاد الغدة المفرطة قبل الجراحة.",
            "هذا من قليلات مشكلات الغدد الصماء التي تشفى بالجراحة — عندما تتفق الصورة البيوكيميائية والتصوير وتكون غدة واحدة هي السبب، الإزالة الموجهة هي الجواب المعياري.",
          ],
        },
        {
          h2: "العملية وبعدها",
          paras: [
            "العملية شق صغير مركّز، غالباً في اليوم ذاته، تزيل الغدة المفرطة فقط مع إبقاء الغدد السليمة. الأيدي المتمرسة تحمي عصب الصوت والغدد الباقية — المبادئ نفسها كجراحة الدرقية.",
            "بعدها يُراقب الكالسيوم بدقة — متلازمة العظم الجوعي متوقعة وتُدار — والشفاء يُقاس بكالسيوم طبيعي في المتابعة. جراحك يعطيك هذه الأرقام في أول مراجعة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الكالسيوم المرتفع يعني دائماً جراحة جارات درقية؟",
          a: "لا — للكالسيوم المرتفع أسباب أخرى تُستبعد أولاً. عندما يُثبت التشخيص فرط نشاط الجارات الدرقية وتُحدَّد الغدة، الجراحة هي الجواب الشافي.",
        },
        {
          q: "هل جراحة الجارات الدرقية عملية كبيرة؟",
          a: "إنها صغيرة وموجهة — شق مركّز، غالباً يوم واحد — لكنها جراحة غدد صماء: الدقة أهم من حجم الشق، ولهذا الخبرة مهمة.",
        },
        {
          q: "ماذا يحدث للكالسيوم بعد الجراحة؟",
          a: "يُراقب بدقة لأيام — الانخفاضات متوقعة وتُدار بالكالسيوم وفيتامين د — والشفاء طويل الأمد يُؤكد بكالسيوم طبيعي في المتابعة.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "الكالسيوم المرتفع يستحق مساراً واضحاً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر تاريخ تحاليل الدم.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "رژێنەکانی تەنیشت رژێنی دەرەقی و کالسیۆم: کەی نەشتەرگەری وەڵامەکەیە",
      metaDescription:
        "رژێنەکانی تەنیشت رژێنی دەرەقی (رژێنەکانی رێکخەری کالسیۆم) کالسیۆم رێک دەخەن. کاتێک یەکێک زیاد کاردەکات، نەشتەرگەری رەفتاریەکی بچووک و تایبەتە بە ئاستی چاکبوونەوەی بەرز. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "رژێنەکانی تەنیشت رژێنی دەرەقی — رێکخەرەکانی کالسیۆم، روونکراون",
      dek: "چوار رژێن لە تەنیشت رژێنی دەرەقیدا کالسیۆمی تۆ رێک دەخەن. کاتێک یەکێک هەڵە دەکات، چاککردنەوەکە بەچاوەڕوانی بچووکە — و هەڵسەنگاندنەکە زۆر تایبەتە.",
      sections: [
        {
          h2: "رژێنەکانی تەنیشت رژێنی دەرەقی چی دەکەن",
          paras: [
            "رژێنەکانی تەنیشت رژێنی دەرەقی — رژێنەکانی رێکخەری کالسیۆم — لە پشتی رژێنی دەرەقیدا دانراون، زۆرجار چوار رادەگرن. کالسیۆمی خوێنەکەت بە خولەک بە خولەک دەخوێنەوە و بە هۆرمۆنێکی تاکە رێکی دەخەن. کاتێک یەکێک زیاد کاردەکات، کالسیۆم بەرز دەبێت — بە ئارامی، لە ماوەی ساڵاندا.",
            "شێوازی کلاسیکی بە راستەوخۆ دەدۆزرێتەوە: کالسیۆمی بەرز لەسەر تاقیکردنەوەی روتینی خوێن، دووبارە و پشتڕاستکراو. نیشانەکان — ئەگەر هەبن — لەنەدراون: ماندووبون، بەردی کلی، ژانی ئێسک، کەمی تێکەڵبوون، قورسبوونی ناو رێگا.",
          ],
        },
        {
          h2: "هەڵسەنگاندنەکە زۆر تایبەتە",
          paras: [
            "زنجیرەی دیاریکردنەوە: کالسیۆمی بەرزی دووبارە لەگەڵ هۆرمۆنی رژێنی تەنیشتی بەرزی نەگونجاو، پشکنینی کلی و vitamin D، هەڵسەنگاندنی ئێسک، و وێنەبرداری شوێنیی بۆ دۆزینەوەی ئەو رژێنە زیادکارە پێش نەشتەرگەری.",
            "ئەمە یەکێکە لە کەم کێشەکانی سیستەمی هۆرمۆندا کە نەشتەرگەری چاکی دەکاتەوە — کاتێک وێنە و بایۆکیمیا یەکتر دەبژێنەوە و تاکە رژێنەکە بەرپرسە، لابردنی تایبەت وەڵامی پێوەنددارە.",
          ],
        },
        {
          h2: "نەشتەرگەرییەکە و دوایی",
          paras: [
            "نەشتەرگەرییەکە برینێکی بچووک و تایبەتە، زۆرجار هەمان رۆژ، تەنها ئەو رژێنە زیادکارە لادەبات و رژێنە تەندروستەکانی رێکخەری کالسیۆم بەجێ دەهێلێت. دەستی شارەزاکان رگەی دەنگ و رژێنە ماوەکان پاراستوو دەهێڵن — هەمان بنەمای نەشتەرگەری رژێنی دەرەقی.",
            "دوای ئەوە کالسیۆم بە وردی چاودێری دەکرێت — نەخۆشی ئێسکی برس لەچاوەڕواندایە و رێبەری دەکرێت — و چاکبوونەوەکە بە کالسیۆمی ئاسایی لە شوێنکەوتندا پێوانە دەکرێت. نەشتەرگەرەکەت دەبێت ئەو ژمارانە لە یەکەم پێداچوونەوە بدات.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا کالسیۆمی بەرز هەمیشە واتای نەشتەرگەری رژێنی تەنیشتییە؟",
          a: "نەخێر — کالسیۆمی بەرز هۆکاری تری هەیە کە یەکەم لادەخرێن. کاتێک دیاریکردنەوەکە پشتڕاست دەکرێتەوە و رژێنەکە دەدۆزرێتەوە، نەشتەرگەرییەکە وەڵامی چاکبوونەوەیە.",
        },
        {
          q: "ئایا نەشتەرگەری رژێنی تەنیشتی نەشتەرگەرییەکی گەورەیە؟",
          a: "بچووک و تایبەتە — برینێکی تایبەت، زۆرجار رۆژانە — بەڵام نەشتەرگەرییەکی هۆرمۆنییە: وردی زیاتر لە قەبارەی برینەکە گرنگە، و بۆیە ئەزموون گرنگە.",
        },
        {
          q: "چی دەبێتەوە کالسیۆمەکەم دوای نەشتەرگەری؟",
          a: "بە وردی بۆ چەند رۆژێک چاودێری دەکرێت — دابەشبوونەکان لەچاوەڕواندایە و بە کالسیۆم و vitamin D رێبەری دەکرێن — و چاکبوونەوەی درێژخایەن بە کالسیۆمی ئاسایی لە شوێنکەوتندا دەسەلمێنرێت.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "کالسیۆمی بەرز شایانی رێگایەکی روونە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. مێژووی تاقیکردنەوەکانی خوێنەکانت بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C8 · scar care ──
  {
    slug: "scar-care-after-surgery",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Scar Care After Surgery: What Actually Works",
      metaDescription:
        "Scar care is simple, cheap, and genuinely effective — if you do the right things at the right time. A practical timeline from Dr. Harman's practice in Erbil.",
      title: "Scar care — the practical timeline that works",
      dek: "A scar is the operation's lasting signature. A few simple habits decide how it reads a year from now.",
      sections: [
        {
          h2: "The first weeks: protection",
          paras: [
            "While the wound is closed and healing, the job is protection: keep dressings clean and dry as instructed, avoid tension on the area, and do not pick at scabs or stitches. Nutrition, hydration and not smoking genuinely speed healing — the boring things are the powerful things.",
            "Warning signs that need review rather than cream: spreading redness, increasing pain, discharge, gaping edges or fever.",
          ],
        },
        {
          h2: "Weeks to months: the active phase",
          paras: [
            "Once fully healed — no scabs, no openings — scar care becomes active: silicone gel or sheets (the best-evidenced option), gentle massage to keep the scar soft and mobile, and strict sun protection for months, because young scars pigment permanently in sunlight.",
            "Hypertrophic or keloid-prone scars — raised, red, itchy — deserve earlier review; there are effective treatments, and timing matters.",
          ],
        },
        {
          h2: "What does not work",
          paras: [
            "Vitamin E oil, miracle creams and 'scar removal' products sold with dramatic claims: none outperforms silicone plus sun protection plus patience. Scars mature for 12–18 months; the final result is worth judging late, not early.",
            "Your surgeon should tell you which scar type you have and its realistic outlook — that honest frame is part of the operation's aftercare.",
          ],
        },
      ],
      faqs: [
        {
          q: "When can I start scar massage?",
          a: "When the wound is fully closed with no scabs or openings — usually a few weeks after surgery. Your discharge instructions give your specific timing.",
        },
        {
          q: "Does silicone gel really work?",
          a: "Yes — it is the best-evidenced scar treatment available over the counter, alongside sun protection. Consistency for months is what makes it work.",
        },
        {
          q: "My scar is raised and itchy — is that normal?",
          a: "A raised, red, itchy scar may be hypertrophic or keloid-prone and deserves earlier review — effective treatments exist, and timing improves them.",
        },
      ],
      guideLinks: ["wounds"],
      ctaTitle: "A scar that worries you deserves a look",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "العناية بالندبات بعد الجراحة: ما ينجح فعلاً",
      metaDescription:
        "العناية بالندبات بسيطة ورخيصة وفعالة فعلاً — إذا فعلت الأشياء الصحيحة في الوقت الصحيح. جدول عملي من ممارسة د. هرمان في أربيل.",
      title: "العناية بالندبات — الجدول العملي الذي ينجح",
      dek: "الندبة التوقيع الدائم للعملية. عادات بسيطة قليلة تقرر كيف تُقرأ بعد سنة.",
      sections: [
        {
          h2: "الأسابيع الأولى: الحماية",
          paras: [
            "بينما الجرح مغلق ويلتئم، المهمة الحماية: حافظ على الضمادات نظيفة وجافة كما أُرشدت، تجنب الشد على المنطقة، ولا تنتزع القشور أو الغرز. التغذية والترطيب وعدم التدخين تسرّع الالتئام فعلاً — الأشياء المملة هي القوية.",
            "علامات إنذار تحتاج مراجعة لا كريماً: احمرار منتشر، ألم متزايد، إفراز، جوانب متباعدة أو حمى.",
          ],
        },
        {
          h2: "أسابيع إلى أشهر: المرحلة النشطة",
          paras: [
            "بعد الالتئام الكامل — دون قشور أو فتحات — تصبح العناية نشطة: جل أو ألواح السيليكون (الخيار الأكثر إثباتاً)، تدليك لطيف لإبقاء الندة ناعمة ومتحركة، وحماية صارمة من الشمس لأشهر، لأن الندبات الحديثة تصطبغ بشكل دائم في ضوء الشمس.",
            "الندبات البارزة أو الميالة للكلويد — مرتفعة، حمراء، حاكّة — تستحق مراجعة أبكر؛ هناك علاجات فعالة، والتوقيت مهم.",
          ],
        },
        {
          h2: "ما لا ينجح",
          paras: [
            "زيت فيتامين هـ، الكريمات المعجزة ومنتجات «إزالة الندبات» المباعة بادعاءات درامية: لا شيء يتفوق على السيليكون مع الحماية من الشمس والصبر. تنضج الندبات 12–18 شهراً؛ النتيجة النهائية تستحق الحكم المتأخر لا المبكر.",
            "جراحك ينبغي أن يخبرك بنوع ندبتك وواقعها — ذلك الإطار الصريح جزء من العناية اللاحقة بالعملية.",
          ],
        },
      ],
      faqs: [
        {
          q: "متى أبدأ تدليك الندبة؟",
          a: "عندما يكون الجرح مغلقاً بالكامل دون قشور أو فتحات — عادة بضعة أسابيع بعد الجراحة. تعليمات الخروج تعطي توقيتك المحدد.",
        },
        {
          q: "هل جل السيليكون يعمل حقاً؟",
          a: "نعم — إنه العلاج الأكثر إثباتاً المتاح دون وصفة، إلى جانب الحماية من الشمس. الاتظام لأشهر هو ما يجعله يعمل.",
        },
        {
          q: "ندبتي بارزة وحكّة — هل هذا طبيعي؟",
          a: "الندبة البارزة الحمراء الحاكّة قد تكون مفرطحة أو ميالة للكلويد وتستحق مراجعة أبكر — علاجات فعالة موجودة، والتوقيت يحسّنها.",
        },
      ],
      guideLinks: ["wounds"],
      ctaTitle: "ندبة تقلقك تستحق نظرة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "چاودێری برین دوای نەشتەرگەری: ئەوەی بەڕاستی کاردەکات",
      metaDescription:
        "چاودێری برین سادە و کەم خرجە و بەڕاستی کاریگەرە — ئەگەر ئەو شتانەی راستەکان لە کاتی راستدا بکەیت. خشتەیەکی کرداری لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "چاودێری برین — خشتەی کرداری کە کاردەکات",
      dek: "برینەکە واژۆی بەردەوامی نەشتەرگەرییەکەیە. چەند ئادەتی سادە دیاری دەکەن چۆن لە یەک ساڵی داهاتوودا دەخوێندرێتەوە.",
      sections: [
        {
          h2: "هەفتە یەکەمەکان: پاراستن",
          paras: [
            "کاتێک برینەکە داخراوە و چاک دەبێتەوە، کارەکە پاراستنە: پانییەکان پاک و وشک بپارێزە وەک رێنماییت کراوە، کێشان لەسەر ناوچەکە دوور بکەوە، و قوڕاغ یان تەرکیس مەکەنە. خواردن، ئاوخواردن و نە چەکاندن بەڕاستی چاکبوونەوە خێرا دەکەن — ئەو شت ماندووانە ئەو شت بەهێزانە.",
            "نیشانە ئاگادارییەکانی پێویستیان بە پێداچوونەوەیە نە کرێم: سووری بڵاوکراو، ئاگری زیادەوە، دەرد، لێواری لادراو یان تا.",
          ],
        },
        {
          h2: "هەفتە تا مانگ: قۆناغی چالاک",
          paras: [
            "کاتێک بە تەواوی چاک بووەتەوە — بێ قوڕاغ، بێ کردنەوە — چاودێری برین چالاک دەبێت: ژێل یان پەنگەلی silicone (گونجاوترین هەڵبژاردنی بەڵگەدار)، ماساژی نەرم بۆ نەرم و جوڵاو هێشتنی برینەکە، و پاراستنی سەخت لە تیشکی خۆر بۆ چەند مانگێک، چونکە برینە نوێکان لە تیشکی خۆردا بە بەردەوامی رەنگ دەگرن.",
            "برینە بەرزەکان یان ئەوەی مایلی کەلۆیدن — بەرز، سوور، ئاوسووک — شایانی پێداچوونەوەی زووترن؛ چارەسەری کاریگەر هەیە، و کات گرنگە.",
          ],
        },
        {
          h2: "ئەوەی ناکات",
          paras: [
            "تۆپی vitamin E، کرێمی سەرسوڕهێنەر، و بەرهەمەکانی «لابردنی برین» کە بە بەڵگەی سەرسوڕهێنەر دەفرۆشرێن: هیچیان لە silicone لەگەڵ پاراستنی خۆر و ئارامی باشتر نین. برینەکان لە ماوەی ١٢–١٨ مانگدا پەرە دەگرن؛ ئەنجامی کۆتایی شایانی هەڵسەنگاندنی دواوەیە، نە زوو.",
            "نەشتەرگەرەکەت دەبێت پێت بڵێت کام جۆری برینت هەیە و چاوەڕوانیی راستەقینەکەی — ئەو چوارچێوە راستەقینەیە بەشێکە لە چاودێری دوای نەشتەرگەرییەکە.",
          ],
        },
      ],
      faqs: [
        {
          q: "کەی دەتوانم ماساژی برین دەست پێ بکەم؟",
          a: "کاتێک برینەکە بە تەواوی داخراوە بێ قوڕاغ یان کردنەوە — زۆرجار چەند هەفتەیەک دوای نەشتەرگەری. رێنماییی دەرچوونەکەت کاتی تایبەتی تۆ پێت دەدات.",
        },
        {
          q: "ئایا ژێلی silicone بەڕاستی کاردەکات؟",
          a: "بەڵێ — گونجاوترین چارەسەری برینی بەڵگەدارە کە بێ نووسین بەردەستە، لەگەڵ پاراستنی خۆر. بەردەوامی بۆ چەند مانگێک ئەوەیە کە کاری دەکات.",
        },
        {
          q: "برینەکەم بەرزە و ئاوسووکە — ئایا ئەمە ئاسایییە؟",
          a: "برینێکی بەرزی سووری ئاوسووک لەوانەیە hypertrophic یان مایلی کەلۆید بێت و شایانی پێداچوونەوەی زووترە — چارەسەری کاریگەر هەیە، و کات باشیان دەکات.",
        },
      ],
      guideLinks: ["wounds"],
      ctaTitle: "برینێکی نیگەرانت هەیە شایانی سەیرکردنە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },

  // ── C9 · abdominal pain ──
  {
    slug: "abdominal-pain-when-to-see-a-surgeon",
    publishedOn: "2026-12-15",
    service: "gi",
    en: {
      metaTitle: "Abdominal Pain: When to See a Surgeon",
      metaDescription:
        "Most abdominal pain settles — but a specific pattern means surgical assessment, not another antacid. Know when to see a surgeon, and when it is an emergency. From Dr. Harman's practice in Erbil.",
      title: "Abdominal pain — when is it a surgeon's question?",
      dek: "Belly pain is the most common complaint in any clinic. The trick is knowing which kind belongs to a surgeon.",
      sections: [
        {
          h2: "The kinds that settle on their own",
          paras: [
            "Cramps after eating, gas, a stomach bug, constipation — most abdominal pain is functional or infectious and settles within days with simple measures. Recurring mild pain is worth discussing at a visit, but it rarely belongs to a surgeon.",
            "The pattern matters more than the intensity: where it hurts, what makes it better or worse, and how it behaves over time.",
          ],
        },
        {
          h2: "The surgical pattern",
          paras: [
            "See a surgeon when pain is localised and persistent in one spot, when it follows meals predictably (gallbladder pattern), when it comes with a lump, a previous surgery, or groin pain that worsens with effort (hernia pattern), or when scans have found something that needs a surgical opinion.",
            "Appendicitis, cholecystitis, hernia complications, bowel obstruction and perforation are the classic surgical emergencies behind abdominal pain — and each has its own warning pattern worth knowing.",
          ],
        },
        {
          h2: "The emergency list",
          paras: [
            "Emergency department now: severe rigid abdomen, pain with fever and vomiting, pain with fainting, vomiting blood, black stools, a painful hard lump that will not settle, or sudden tearing pain through to the back.",
            "Do not 'wait and see' with these — several of them are measured in hours, not days.",
          ],
        },
      ],
      faqs: [
        {
          q: "How do I know my belly pain needs a surgeon?",
          a: "Localised persistent pain, predictable meal-related patterns, a lump, groin pain worsening with effort, or an imaging finding needing an opinion — these deserve surgical assessment. Everything else usually settles or belongs to another specialty first.",
        },
        {
          q: "Is every severe belly pain an emergency?",
          a: "Severity alone is not the rule — the rigid abdomen, the fever combination, the fainting, the bleeding and the tearing pain are. That list is worth memorising.",
        },
        {
          q: "Should I see a surgeon before or after a scan?",
          a: "Either way works — but a surgeon reads scans with an operative eye and can tell you which findings actually change treatment. Bring every report you have.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "Pain with a pattern deserves an opinion",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "ألم البطن: متى تراجع جراحاً",
      metaDescription:
        "معظم ألم البطن يهدأ — لكن نمط محدد يعني تقييماً جراحياً، لا مضاد حموضة آخر. اعرف متى تراجع جراحاً، ومتى يكون طوارئ. من ممارسة د. هرمان في أربيل.",
      title: "ألم البطن — متى يكون سؤال جراح؟",
      dek: "ألم البطن أكثر الشكاوى شيوعاً في أي عيادة. الحيلة هي معرفة أي نوع ينتمي لجراح.",
      sections: [
        {
          h2: "الأنواع التي تهدأ من تلقاء نفسها",
          paras: [
            "تقلصات بعد الأكل، غازات، عدوى معدية، إمساك — معظم ألم البطن وظيفي أو معدٍ ويهدأ خلال أيام بتدابير بسيطة. الألم الخفيف المتكرر يستحق المناقشة في زيارة، لكنه نادراً ما ينتمي لجراح.",
            "النمط أهم من الشدة: أين يؤلم، ما يحسّنه أو يسيئه، وكيف يتصرف مع الوقت.",
          ],
        },
        {
          h2: "النمط الجراحي",
          paras: [
            "راجع جراحاً عندما يكون الألم موضعيًا ومستمراً في نقطة واحدة، أو يتبع الوجبات بتوقع (نمط المرارة)، أو يأتي مع كتلة، عملية سابقة، أو ألم أربية يزداد مع الجهد (نمط الفتق)، أو عندما تجد الأشعة شيئاً يحتاج رأياً جراحياً.",
            "التهاب الزائدة، التهاب المرارة، مضاعفات الفتق، انسداد الأمعاء والانثقاب هي الطوارئ الجراحية الكلاسيكية خلف ألم البطن — ولكل منها نمط إنذار يستحق المعرفة.",
          ],
        },
        {
          h2: "قائمة الطوارئ",
          paras: [
            "قسم الطوارئ الآن: بطن مشدود صلب، ألم مع حمى وقيء، ألم مع إغماء، قيء بدمي، براز أسود، كتلة صلبة مؤلمة لا تهدأ، أو ألم مفاجئ تمدّد للخلف.",
            "لا «انتظر وانظر» مع هذه — عدداً منها يُقاس بالساعات لا الأيام.",
          ],
        },
      ],
      faqs: [
        {
          q: "كيف أعرف أن ألم بطني يحتاج جراحاً؟",
          a: "ألم موضعي مستمر، أنماط مرتبطة بالوجبات، كتلة، ألم أربية يزداد مع الجهد، أو نتيجة تصوير تحتاج رأياً — هذه تستحق تقييماً جراحياً. الباقي عادة يهدأ أو ينتمي لتخصص آخر أولاً.",
        },
        {
          q: "هل كل ألم بطن شديد طوارئ؟",
          a: "الشدة وحدها ليست القاعدة — البطن المشدود، التركيب مع الحمى، الإغماء، النزف والألم المتمدد هي. تلك القائمة تستحق الحفظ.",
        },
        {
          q: "هل أرى الجراحاً قبل أو بعد الأشعة؟",
          a: "أيّاهما يصلح — لكن الجراح يقرأ الأشعة بعين جراحية ويقول لك أي النتائج تغيّر العلاج فعلاً. أحضر كل تقرير لديك.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "ألم بنمط يستحق رأياً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ژانی ناو سک: کەی بڕۆیت لای نەشتەرگەر",
      metaDescription:
        "زۆربەی ژانی ناو سک ئارام دەبێتەوە — بەڵام شێوازێکی دیاریکراو واتای هەڵسەنگاندنی نەشتەرگەرییە، نە ترشەکەشی تر. کەی بڕۆیت لای نەشتەرگەر، و کەی داروخانەییە تێبگە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "ژانی ناو سک — کەی پرسیاری نەشتەرگەرە؟",
      dek: "ژانی سک یان زگ باوترین شکایاتە لە هەر کلینیکێکدا. تاکتیکەکە ئەوەیە کە بزانیت کام جۆرەکەی نەشتەرگەرە.",
      sections: [
        {
          h2: "ئەو جۆرانەی خۆیان ئارام دەبنەوە",
          paras: [
            "ئاڵۆزی دوای خواردنەوە، گاز، کوژانەوەی گەدە، قورسبوونی ناو رێگا — زۆربەی ژانی ناو سک فەنکشنال یان کوژراوە و لە ماوەی چەند رۆژێکدا بە چارەسەری سادە ئارام دەبێتەوە. ژانی سووکی دووبارەبوونەوە شایانی گفتوگۆ لە سەردانێکدایە، بەڵام بە نایابی نەشتەرگەرە.",
            "شێوازەکە زیاتر لە توندی گرنگە: لە کوێ ئاگر دەکات، چی باشی دەکات یان خراپی، و چۆن لە کاتدا روو دەدات.",
          ],
        },
        {
          h2: "شێوازی نەشتەرگەری",
          paras: [
            "بڕۆ لای نەشتەرگەر کاتێک ژانەکە کەندراو و بەردەوامە لە خاڵێکی تاکەدا، کاتێک بەپێی خواردنەوە بە شێوەیەکی پێشبینیکراو دێت (شێوازی تورەگە)، کاتێک لەگەڵ گرێ، نەشتەرگەری پێشوو، یان ژانی سەرمیزەلانێک کە لەگەڵ هەوڵ گەرمتر دەبێت (شێوازی فتق)، یان کاتێک وێنەبرداری شتێکی دۆزیوەتەوە کە پێویستی بە بۆچۆنی نەشتەرگەرییە.",
            "التهابی زائدە، التهابی تورەگە، کێشەکانی فتق، ئاستنگی رێگای هەڵمەسین و تێکەڵبوون ئەو داروخانەی نەشتەرگەریی کلاسیکانەن لە پشتی ژانی ناو سکەوە — و هەر یەکێک شێوازی ئاگاداری تایبەتی خۆی هەیە کە شایانی ناسینە.",
          ],
        },
        {
          h2: "لیستی داروخانە",
          paras: [
            "ئێستا بۆ بەشی داروخانە: ناو سکی سەخت و وەک تەخت، ژانی لەگەڵ تا و رشانەوە، ژانی لەگەڵ لەخۆچوون، رشانەوە لەگەڵ خوێن، پیسایی رەنگ کال، گرێیەکی سەختی ئاگردار کە ئارام نابێتەوە، یان ژانی کەتایی لێدراوی ناکاو تا پشتەوە.",
            "لەگەڵ ئەمانە «چاوەڕوانی و بینین» مەکە — هەندێکیان بە کاتژمێر پێوانە دەکرێن، نە رۆژ.",
          ],
        },
      ],
      faqs: [
        {
          q: "چۆن دەزانم ژانی سکەکەم پێویستی بە نەشتەرگەر هەیە؟",
          a: "ژانی کەندراوی بەردەوام، شێوازە پەیوەندیدار بە خواردنەوە، گرێ، ژانی سەرمیزەلان کە لەگەڵ هەوڵ گەرمتر دەبێت، یان دۆزینەوەیەکی وێنەبرداری کە پێویستی بە بۆچۆنە — ئەمانە شایانی هەڵسەنگاندنی نەشتەرگەرین. ئەوەی تر زۆرجار ئارام دەبنەوە یان یەکەم پێوەندیان بە پسپۆریەکی ترە.",
        },
        {
          q: "ئایا هەموو ژانی توندی ناو سک داروخانەییە؟",
          a: "توندی تەنها یاسا نییە — ئەو ناو سکی سەختە، ئەو تێکەڵەی تاوە، ئەو لەخۆچوونە، ئەو خوێنڕەکەنە و ئەو ژانی کەتایییانە. ئەو لیستە شایانی هەڵوێشتنە.",
        },
        {
          q: "ئایا نەشتەرگەر یەکەم بینم یان دوای وێنەبرداری؟",
          a: "هەردووک گونجاون — بەڵام نەشتەرگەر وێنەکان بە چاوی نەشتەرگەری دەخوێنێتەوە و دەتوانێت پێت بڵێت کام دۆزینەوە بەڕاستی چارەسەر دەگۆڕێت. هەر راپۆرتێکت هەیە بهێنە.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "ژانییەکی شێوازدار شایانی بۆچۆنە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C10 · umbilical hernia ──
  {
    slug: "umbilical-hernia-repair",
    publishedOn: "2026-12-15",
    service: "hernia",
    en: {
      metaTitle: "Umbilical Hernia Repair: What It Involves and When to Have It",
      metaDescription:
        "An umbilical hernia is a small opening at the navel that can become a real emergency if it gets stuck. How repair works, open or keyhole, and when it is urgent — from Dr. Harman's practice in Erbil.",
      title: "Umbilical hernia repair — a small opening, a real decision",
      dek: "A bulge at the navel is common after pregnancy, weight gain, or prior surgery — and the repair is usually straightforward when it is planned.",
      sections: [
        {
          h2: "What an umbilical hernia is",
          paras: [
            "An umbilical hernia is a small opening in the abdominal wall at the navel. Fat, and sometimes bowel, pushes through it and shows as a bulge that grows with coughing, standing, or effort and flattens when you lie down.",
            "In adults it does not close on its own. Pregnancy, weight gain, chronic cough, constipation, and previous abdominal surgery all raise the pressure that makes the opening give way.",
          ],
        },
        {
          h2: "When to fix it",
          paras: [
            "Elective repair is worth discussing once the hernia is growing, painful, catching under clothing or skin, or simply on your mind. Small painless hernias can be watched with clear advice on what change would bring you back.",
            "The emergency pattern is different: sudden severe pain at the bulge, vomiting, red or dark discolouration, or a hard tender lump that will not go back in. That can mean trapped or strangulated bowel — go to the emergency department now, not to a clinic appointment.",
          ],
        },
        {
          h2: "The repair and the recovery",
          paras: [
            "Small umbilical hernias are usually repaired open, stitching the opening closed; larger or recurrent ones are usually strengthened with mesh. Keyhole repair suits some anatomy and some histories. The choice is made at assessment, not from a scan picture alone.",
            "We use highest-quality mesh to international standards — for both open and keyhole repair. Many repairs are day-case; light activity resumes within days and lifting is guided for a few weeks. Recurrence risk is lower with a well-performed mesh repair, and the follow-up plan matters as much as the operation.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does an umbilical hernia always need surgery?",
          a: "In adults the opening does not close by itself, but a small painless hernia can be observed safely. Repair is recommended once it is growing, painful, or interfering — and urgently if the emergency pattern appears.",
        },
        {
          q: "Is the repair open or keyhole?",
          a: "Both are used. Small hernias are usually repaired open; larger, bilateral, or recurrent ones may suit keyhole repair with mesh. Your anatomy and history decide, at the assessment.",
        },
        {
          q: "How long is recovery?",
          a: "Many people are home the same day and back to desk work within days. Lifting and heavy effort are guided for a few weeks — you leave with a specific plan.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "A bulge you can see deserves an opinion",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "إصلاح الفتق السري: ما ينطوي عليه ومتى يُجرى",
      metaDescription:
        "الفتق السري فتحة صغيرة في السرة قد تصبح حالة طارئة حقيقية إذا انحبست. كيف يتم الإصلاح، مفتوحاً أو بالمنظار، ومتى يكون عاجلاً — من عيادة د. هرمان في أربيل.",
      title: "إصلاح الفتق السري — فتحة صغيرة، قرار حقيقي",
      dek: "انتفاخ عند السرة شائع بعد الحمل أو زيادة الوزن أو جراحة سابقة — والإصلاح عادةً مباشر عندما يكون مخططاً له.",
      sections: [
        {
          h2: "ما هو الفتق السري",
          paras: [
            "الفتق السري فتحة صغيرة في جدار البطن عند السرة. يبرز منها دهون وأحياناً أمعاء، فيظهر انتفاخ يكبر مع السعال أو الوقوف أو المجهود ويستوي عند الاستلقاء.",
            "عند البالغين لا تُغلق الفتحة من تلقاء نفسها. الحمل، زيادة الوزن، السعال المزمن، الإمساك، وجراحات البطن السابقة كلها تزيد الضغط الذي يجعل الفتحة تتفتح.",
          ],
        },
        {
          h2: "متى يُنصح بالإصلاح",
          paras: [
            "الإصلاح الاختياري يستحق النقاش عندما يكبر الفتق، أو يصبح مؤلماً، أو يحتك بالملابس أو الجلد، أو يشغل بالك. الفتق الصغير غير المؤلم يمكن مراقبته مع إرشادات واضحة.",
            "الطوارئ مختلفة: ألم مفاجئ شديد عند الانتفاخ، قيء، تغير لون إلى الأحمر أو الداكن، أو كتلة صلبة مؤلمة لا تعود إلى مكانها. قد تعني معيقة أو مختنقة — توجّه إلى قسم الطوارئ الآن.",
          ],
        },
        {
          h2: "الإصلاح والتعافي",
          paras: [
            "الفتق السري الصغير يُصلَّح عادةً بالجراحة المفتوحة بإغلاق الفتحة؛ الأكبر أو المتكرر يُعزَّز عادةً بشبكة. الإصلاح بالمنظار يناسب بعض الحالات. القرار يُتخذ عند التقييم.",
            "نستخدم أفضل شبكة عالية الجودة وفق المعايير الدولية — سواء في الجراحة المفتوحة أو بالمنظار. كثير من الإصلاحات تتم في يوم واحد؛ النشاط الخفيف خلال أيام ويُوجَّه التحول لبضعة أسابيع. متابعة الجراحة تهم بقدر العملية.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الفتق السري يحتاج دائماً إلى جراحة؟",
          a: "عند البالغين لا تُغلق الفتحة من تلقاء نفسها، لكن الفتق الصغير غير المؤلم يمكن مراقبته بأمان. يُنصح بالإصلاح عند النمو أو الألم أو التأثير على الحياة — وعاجلاً عند ظهور علامات الطوارئ.",
        },
        {
          q: "هل الإصلاح مفتوح أم بالمنظار؟",
          a: "يُستخدم الاثنان. الصغير عادةً مفتوح؛ الأكبر أو المتكرر قد يناسبه المنظار مع شبكة. تشريحك وتاريخك يحددان، عند التقييم.",
        },
        {
          q: "كم يستغرق التعافي؟",
          a: "كثير من المرضى يعودون إلى المنزل في نفس اليوم وإلى العمل المكتبي خلال أيام. التحول والجهد الثقيل يُوجَّهان لبضعة أسابيع — تغادر بخطة محددة.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "انتفاخ مرئي يستحق رأياً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "چاککردنەوەی فتقی ناوک — چییە و کەی دەکرێتەوە",
      metaDescription:
        "فتقی ناوک کردنەوەیەکی بچووکە لە شوێنی ناوک کە ئەگەر گیری بکرێت دەبێتە بۆڵێتەیەکی راستەقینە. چۆن چاک دەکرێتەوە، کراوە یان بە نازوور، و کەی جلییە — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "چاککردنەوەی فتقی ناوک — کردنەوەیەکی بچووک، بڕیارێکی گرنگ",
      dek: "دەرپەڕیویەک لە شوێنی ناوک دوای دایکبوون، زیادبوونی کێش، یان نەشتەرگەری پێشوو شایە — و چاککردنەوەکە زۆرجار ئاسایییە کاتێک بە پلان بێت.",
      sections: [
        {
          h2: "فتقی ناوک چییە",
          paras: [
            "فتقی ناوک کردنەوەیەکی بچووکە لە دیواری سک لە شوێنی ناوکدا. چەوری، و هەندێک جار رودەک، لێ دەدەنە دەرەوە و وەک دەرپەڕیویەک دیار دەبێت کە لەگەڵ تووکە و وەستان گەورە دەبێت و کاتێک دادەنیتە خوارەوە هاوسەنگ دەبێت.",
            "لە پێغەمباراندا بە خۆی داناگرێتەوە. دایکبوون، زیادبوونی کێش، تووکەی بەردەوام، قەبووڵبوون، و نەشتەرگەری پێشووی سک هەمووی فشار زیاد دەکەن کە کردنەوەکە دەدەنەوە.",
          ],
        },
        {
          h2: "کەی دەبێت چاکی بکەیتەوە",
          paras: [
            "چاککردنەوەی پلاندار شایانی قسەیە کاتێک فتقەکە گەورە دەبێت، ئاگردار بێت، لە جل یان پۆست دەستنیشان بێت، یان تەنها بیرت لێ بێت. فتقی بچووکی بێ ئاگر دەکرێت چاودێری بکرێت بە رێنماییی روون.",
            "دۆخی داروخانەیی جیاوازە: ئاگری لەناکاو لە دەرپەڕیوەکە، رشانەوە، رەنگی سوور یان تاریک، یان گرێیەکی سروشت و ئاگردار کە ناگەڕێتەوە. ئەوە دەتوانێت واتای رودێکی گیراو یان دەستکەوتوبوو بێت — ئێستا بڕۆ بۆ بەشی فریاکەوتنی، نەک چاوپێکەوتنی کلینیک.",
          ],
        },
        {
          h2: "چاککردنەوەکە و دوایی",
          paras: [
            "فتقی ناوکی بچووک زۆرجار بە نەشتەرگەری کراوە چاک دەکرێتەوە، کردنەوەکە دەگیرێتەوە؛ ئەو گەورەکان یان دووبارەکان زۆرجار بە مێش (شەبەکە) بەهێز دەکرێنەوە. چاککردنەوە بە نازوور (لاپرۆسکۆپ) گونجاوی هەندێک دیارکردن و مێژوویە. بڕیار لە هەڵسەنگاندندا دەکرێت، نەک تەنها لە وێنەیەکەوە.",
            "ئێمە باوترین مێش (شەبەکە)ی بەکوالیتی بەپێی پێوەنەکانی نێودەوڵەتی بەکاردەهێنین — هەم بۆ نەشتەرگەری کراوە و هەم بۆ نازوور. زۆربەی چاککردنەوەکان هەمان رۆژن؛ جوڵەی سووک چەند رۆژێکدا دەستپێدەکات و گەیاندن بۆ چەند هەفتەیەک رێنمایی دەکرێت. پلانی شوێنکەوتن وەک نەشتەرگەرییەکە گرنگە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا فتقی ناوک هەمیشە پێویستی بە نەشتەرگەرییە؟",
          a: "لە پێغەمباراندا کردنەوەکە بە خۆی داناگرێتەوە، بەڵام فتقی بچووکی بێ ئاگر دەکرێت بە ئاسایی چاودێری بکرێت. چاککردنەوە پێشنیار دەکرێت کاتێک گەورە دەبێت، ئاگردار بێت، یان کارەکانت بگرێتەوە — و بە خێرایی کاتێک نیشانەکانی داروخانەیی دیار بن.",
        },
        {
          q: "چاککردنەوەکە کراوەیە یان نازوور؟",
          a: "هەردووکان بەکاردێن. فتقی بچووک زۆرجار کراوەیە؛ گەورەکان یان دووبارەکان لەوانەیە گونجاوی نازوور بن بە مێش. دیارکردن و مێژووت لە هەڵسەنگاندندا بڕیار دەدەن.",
        },
        {
          q: "چاکبوونەوەکە چەند کاتە؟",
          a: "زۆربەی خەڵکی هەمان رۆژ دەچنە ماڵەوە و چەند رۆژێکدا بۆ کاری دانیشتوو دەگەڕێنەوە. گەیاندن و هەستی توند بۆ چەند هەفتەیەک رێنمایی دەکرێت — بە پلانێکی دیاری دەرچیت.",
        },
      ],
      guideLinks: ["hernia"],
      ctaTitle: "دەرپەڕیویەکی بینراو شایانی بۆچۆنە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C11 · bariatric eligibility ──
  {
    slug: "do-i-qualify-for-bariatric-surgery",
    publishedOn: "2026-12-15",
    service: "bariatric",
    en: {
      metaTitle: "Do I Qualify for Bariatric Surgery? Criteria and Assessment",
      metaDescription:
        "Weight-loss surgery eligibility is about health risk, not just a number on the scale. The criteria, the assessment, and how the operation is chosen — from Dr. Harman's bariatric practice in Erbil.",
      title: "Do I qualify for bariatric surgery? — how eligibility really works",
      dek: "Eligibility is a health decision built on risk, readiness, and a full assessment — never a single number.",
      sections: [
        {
          h2: "The criteria",
          paras: [
            "The international guidelines are consistent: eligibility is usually BMI ≥ 40 kg/m², or BMI ≥ 35 kg/m² with a weight-related condition such as type 2 diabetes, high blood pressure, or sleep apnoea. Some people with BMI 30–34.9 and uncontrolled metabolic disease can also be considered.",
            "The number opens the conversation — it does not close it. Health risk, your history, and what the assessment finds decide the final answer.",
          ],
        },
        {
          h2: "What the assessment involves",
          paras: [
            "Assessment is deliberately thorough: medical history and examination, blood tests and metabolic review, heart and anaesthetic review, and a dietitian visit. We look at eating patterns, readiness for change, smoking, and the medicines you take.",
            "Surgery is a tool, and follow-up is what makes it durable. Part of qualifying is being ready for the after — the vitamins, the visits, and the habits that keep the result.",
          ],
        },
        {
          h2: "Choosing the operation",
          paras: [
            "There is no single best operation — there is the operation matched to your case. Sleeve gastrectomy, gastric bypass, mini gastric bypass, BPD/DS, and SASI each have a profile, and the choice follows your body, your history, and your goals. We do not place gastric bands — we remove them when they cause problems.",
            "Whatever the operation, honest expectations matter: most weight loss happens over 12–18 months, some regain is common, and the plan is built to meet you where you are — not to promise a number.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is BMI the only criterion?",
          a: "No. BMI opens the door; weight-related conditions, overall health, previous attempts, and readiness for follow-up all shape the decision. The final call is made at assessment.",
        },
        {
          q: "Which operation is the best one?",
          a: "The one matched to your case. Sleeve, bypass, mini bypass, BPD/DS and SASI each suit different situations — the choice follows your anatomy, history, and goals, discussed openly at assessment.",
        },
        {
          q: "What if my BMI is 30–34.9?",
          a: "You may still be considered if you have an uncontrolled metabolic condition such as type 2 diabetes. It is assessed case by case — worth a conversation, not a closed door.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "Eligibility is decided at assessment, not by a calculator",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "هل أأهل لجراحة السمنة؟ المعايير والتقييم",
      metaDescription:
        "أهلية جراحة إنقاص الوزن قرار صحي مبني على المخاطر، لا مجرد رقم على الميزان. المعايير، والتقييم، وكيفية اختيار العملية — من عيادة د. هرمان في أربيل.",
      title: "هل أأهل لجراحة السمنة؟ — كيف تعمل الأهلية فعلاً",
      dek: "الأهلية قرار صحي مبني على المخاطر والاستعداد وتقييم كامل — لا رقم واحد أبداً.",
      sections: [
        {
          h2: "المعايير",
          paras: [
            "الإرشادات الدولية متسقة: الأهلية عادةً مؤشر كتلة الجسم ≥ 40، أو ≥ 35 مع حالة مصاحبة للوزن مثل السكري من النوع الثاني، ارتفاع ضغط الدم، أو انقطاع النفس أثناء النوم. بعض الأشخاص بمؤشر 30–34.9 مع مرض أيضي غير متحكم يمكن مراعاتهم أيضاً.",
            "الرقم يفتح الحوار — لا يغلقه. المخاطر الصحية، تاريخك، وما يجده التقييم يحددون الإجابة النهائية.",
          ],
        },
        {
          h2: "ما يشمله التقييم",
          paras: [
            "التقييم شامل عن قصد: تاريخ وفحص طبي، تحاليل ومراجعة أيضية، قلب ومراجعة تخدير، وزيارة أخصائي تغذية. ننظر في أنماط الأكل، الاستعداد للتغيير، التدخين، والأدوية.",
            "الجراحة أداة، والمتابعة هي ما يجعلها دائمة. جزء من الأهلية هو الاستعداد لما بعد العملية — الفيتامينات، الزيارات، والعادات التي تحفظ النتيجة.",
          ],
        },
        {
          h2: "اختيار العملية",
          paras: [
            "لا توجد أفضل عملية واحدة — توجد العملية المطابقة لحالتك. تكميم المعدة، تحويل المعدة، التحويل المصغر، BPD/DS، وSASI لكل منها ملفها، والاختيار يتبع جسمك وتاريخك وأهدافك. لا نقوم بتركيب حزام المعدة — نقوم بإزالته عند الحاجة.",
            "أياً كانت العملية، التوقعات الواقعية مهمة: أغلق فقدان الوزن خلال 12–18 شهراً، وعودة جزئية شائعة، والخطة تبنى لتلبي حالتك — لا لوعد برقم.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل مؤشر الكتلة هو المعيار الوحيد؟",
          a: "لا. المؤشر يفتح الباب؛ الحالات المصاحبة للوزن، الصحة العامة، المحاولات السابقة، والاستعداد للمتابعة كلها تشكل القرار. القرار النهائي عند التقييم.",
        },
        {
          q: "ما هي العملية الأفضل؟",
          a: "الملائمة لحالتك. التكميم، التحويل، المصغر، BPD/DS وSASI تناسب حالات مختلفة — الاختيار يتبع تشريحك وتاريخك وأهدافك، ويُناقش بوضوح عند التقييم.",
        },
        {
          q: "ماذا لو كان مؤشري 30–34.9؟",
          a: "قد تُراعى حالتك إذا كان لديك مرض أيضي غير متحكم مثل السكري من النوع الثاني. يُقيَّم كل حالة على حدة — يستحق حواراً، لا باباً مغلقاً.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "تُحدد الأهلية عند التقييم لا بآلة حاسبة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "ئایا شایستەی نەشتەرگەری گاژەم؟ مەرجەکان و هەڵسەنگاندن",
      metaDescription:
        "شایستەبوون بۆ نەشتەرگەری کەمکردنەوەی کێش بڕیارێکی تەندروستییە لەسەر مەترسی، نەک تەنها ژمارەیەک لەسەر تەرازوو. مەرجەکان، هەڵسەنگاندنەکە، و چۆن نەشتەرگەرییەکە هەڵدەبژێنرێت — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "شایستەبوون بۆ نەشتەرگەری گاژە — چۆن کار دەکات",
      dek: "شایستەبوون بڕیارێکی تەندروستییە لەسەر مەترسی و ئامادەیی و هەڵسەنگاندنی تەواو — هەرگیز ژمارەیەکی تەنها.",
      sections: [
        {
          h2: "مەرجەکان",
          paras: [
            "رێنماییی نێودەوڵەتییەکان هەتاکەن: شایستەبوون زۆرجار BMI ≥ 40 kg/m² یە، یان BMI ≥ 35 kg/m² لەگەڵ نەخۆشی پەیوەست بە کێش وەک شەکرەی جۆری دووەم، فشاری خوێن، یان پچڕانی هەناسەی خەو. هەندێک کەس بە BMI 30–34.9 و نەخۆشی میتابۆلیکی کۆنترۆڵنەکراویش دەکرێت هەڵسەنگێندرێن.",
            "ژمارەکە قسەکە دەکاتەوە — نەک داخاتەوە. مەترسیی تەندروستی، مێژووت، و ئەوەی هەڵسەنگاندنەکە دەیدۆزێت وەڵامی کۆتایی دەدەن.",
          ],
        },
        {
          h2: "هەڵسەنگاندنەکە چی تێدەگرێت",
          paras: [
            "هەڵسەنگاندنەکە بە ئاراستەی تەواوە: مێژوو و پشکنینی پزیشکی، تاقیکردنەوەی خوێن و پشکنینی میتابۆلیک، دڵ و پشکنینی بێهێنان، و سەردانی پسپۆڕی خۆراک. رەفتاری خواردن، ئامادەیی بۆ گۆڕان، جگەرەکێشی، و ئەو دەرمانانەی دەخۆیت سەیر دەکەین.",
            "نەشتەرگەری ئامرازێکە، و شوێنکەوتن ئەوەیە کە بەردەوامی دەکات. بەشێک لە شایستەبوون ئامادەبوونە بۆ دوای کارەکە — ڤیتامینەکان، سەردانەکان، و ئەو رەفتارانەی ئەنجامەکە پاراست دەکەن.",
          ],
        },
        {
          h2: "هەڵبژاردنی نەشتەرگەرییەکە",
          paras: [
            "هیچ نەشتەرگەرییەکی تەنها باشترین نییە — ئەو نەشتەرگەرییەیە کە لەگەڵ دۆخەکەت دەگونجێت. سلیڤی زەردو، گاستریک باپاس، مینی گاستریک باپاس، BPD/DS، و SASI هەریەکەت پرۆفایلێکی هەیە، و هەڵبژاردنەکە شوێن لەەندەکەت، مێژووت و ئامانجەکانت دەکات. ئێمە بەندی گەدە نادەین — تەنها لای دەدەین کاتێک کێشە دروست دەکات.",
            "بە هەر نەشتەرگەرییەک بیرهەڵدانە راستەقینەکان گرنگن: زۆربەی کەمکردنەوەی کێش لە ماوەی ١٢–١٨ مانگدا روودەدات، هەندێک گەڕانەوە ئاسایییە، و پلانەکە بۆ ئەوە دروست دەکرێت کە تۆیت — نەک بۆ بەڵێنی ژمارەیەک.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا BMI تەنها مەرجە؟",
          a: "نەخێر. BMI دەرگاکە دەکاتەوە؛ نەخۆشییەکانی پەیوەست بە کێش، تەندروستیی گشتی، هەوڵەکانی پێشوو، و ئامادەیی بۆ شوێنکەوتن هەمووی بڕیار دەدەن. وەڵامی کۆتایی لە هەڵسەنگاندندا دەدرێت.",
        },
        {
          q: "کام نەشتەرگەری باشترینە؟",
          a: "ئەوەی لەگەڵ دۆخەکەت دەگونجێت. سلیڤی، باپاس، مینی باپاس، BPD/DS و SASI دۆخی جیاوازیان تێدەگرێت — هەڵبژاردنەکە شوێن لە لەەندەکەت، مێژووت و ئامانجەکانت دەکات و لە هەڵسەنگاندندا بە روونی باس دەکرێت.",
        },
        {
          q: "ئەگەر BMI ـەکەم 30–34.9 بوو؟",
          a: "لەوانەیە هێشتا هەڵسەنگێندرێیت ئەگەر نەخۆشییەکی میتابۆلیکی کۆنترۆڵنەکراوت هەبێت وەک شەکرەی جۆری دووەم. بە پێی دۆخ هەڵسەنگاندن دەکرێت — شایانی قسەیە، نەک داخکردنی دەرگا.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "شایستەبوون لە هەڵسەنگاندندا دیار دەبێت، نەک بە حیسابکەر",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C12 · anal fissure ──
  {
    slug: "anal-fissure-treatment",
    publishedOn: "2026-12-15",
    service: "colorectal",
    en: {
      metaTitle: "Anal Fissure: Symptoms, Treatment, and When It Heals",
      metaDescription:
        "An anal fissure is a small tear that makes going to the toilet painful — and most heal without surgery. First-line care, when an operation helps, and the warning signs — from Dr. Harman's practice in Erbil.",
      title: "Anal fissure — a small tear, a very real pain",
      dek: "Bright red blood on wiping and sharp pain during bowel movements usually means a fissure — treatable, and worth treating properly.",
      sections: [
        {
          h2: "What a fissure is",
          paras: [
            "An anal fissure is a small tear in the lining of the anal canal, most often after hard stools or straining. It hurts sharply during and after a bowel movement, and often shows a little bright red blood on the paper.",
            "It is not piles. Piles (haemorrhoids) usually bleed more and hurt less; a fissure hurts a lot and bleeds less. The spasm around the tear is what keeps it from healing — which is why treating the cycle matters, not just the pain.",
          ],
        },
        {
          h2: "First-line care",
          paras: [
            "Most acute fissures heal within weeks with simple care: fibre and fluids to keep stools soft, avoiding straining and long sitting on the toilet, warm sitz baths, and a short course of protective cream. This is straight treatment, not overtreatment.",
            "The constipation behind the tear is the real target — a fissure treated without soft, regular stools comes back.",
          ],
        },
        {
          h2: "When surgery is considered",
          paras: [
            "If a fissure stays painful beyond 6–8 weeks despite proper care, or keeps returning, a small procedure can break the cycle. Fissurectomy and sphincterotomy, open or with laser, are the standard options — done as day-case in most cases.",
            "Warning signs that need urgent assessment: fever, swelling, worsening pain, or a discharge near the anus — an abscess or fistula may be forming. Bleeding that keeps recurring also deserves a proper look; fissures, piles, and other conditions all share that symptom.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is an anal fissure the same as piles?",
          a: "No. A fissure is a tear — sharp pain during bowel movements with a little bright red blood. Piles are swollen cushions that usually bleed more and hurt less. The treatment paths differ, which is why the assessment matters.",
        },
        {
          q: "Will it heal without surgery?",
          a: "Most acute fissures do — with fibre, soft stools, warm baths, and a short course of cream. Surgery is reserved for the ones that stay painful or keep returning despite proper care.",
        },
        {
          q: "When should I see a surgeon?",
          a: "Pain or bleeding beyond a few weeks, a fissure that keeps coming back, fever or swelling near the anus, or any doubt about the diagnosis — all worth a visit. Early assessment usually means simpler treatment.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "Pain with bleeding deserves a look",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الشقاق الشرجي: الأعراض، العلاج، ووقت الالتئام",
      metaDescription:
        "الشقاق الشرجي تمزق صغير يجعل التبرز مؤلماً — وأغلبه يلتئم دون جراحة. العلاج الأولي، متى تُجرى العملية، وعلامات التحذير — من عيادة د. هرمان في أربيل.",
      title: "الشقاق الشرجي — تمزق صغير، ألم حقيقي جداً",
      dek: "دم أحمر ساطع عند المسح وألم حاد أثناء التبرز يعني عادةً شقاً — قابل للعلاج، ويستحق علاجاً صحيحاً.",
      sections: [
        {
          h2: "ما هو الشقاق",
          paras: [
            "الشقاق الشرجي تمزق صغير في بطانة القناة الشرجية، غالباً بعد براز صلب أو إجهاد. يسبب ألماً حاداً أثناء التبرز وبعده، وغالباً يظهر قليل من الدم الأحمر الساطع على الورق.",
            "ليس البواسير. البواسير عادةً تنزف أكثر وتؤلم أقل؛ الشق يؤلم كثيراً وينزف أقل. التشنج حول التمزق هو ما يمنع الالتئام — ولهذا علاج الدورة أهم من تسكين الألم.",
          ],
        },
        {
          h2: "العلاج الأولي",
          paras: [
            "أغلب الشقوق الحادة تلتئم خلال أسابيع بعناية بسيطة: ألياف وسوائل لجعل البراز طرياً، تجنب الإجهاد والجلوس الطويل على المرحاض، حمامات ماء دافئة، ودورة قصيرة من كريم واقٍ. هذا علاج مباشر، لا مبالغة في العلاج.",
            "الإمساك خلف التمزق هو الهدف الحقيقي — شق يُعالج دون براز طري منتظم يعود.",
          ],
        },
        {
          h2: "متى تُفكر الجراحة",
          paras: [
            "إذا بقي الشق مؤلماً أكثر من 6–8 أسابيع رغم العناية الصحيحة، أو عاد مراراً، إجراء صغير يمكن أن يكسر الدورة. استئصال الشق وقطع العاصرة، مفتوحاً أو بالليزر، هما الخياران المعتادان — وتجرى في يوم واحد في أغلب الحالات.",
            "علامات تستحق تقييماً عاجلاً: حمى، تورم، تفاقم الألم، أو إفرازات قرب الشرج — قد يتكوّن خراج أو الناسور. النزيف المتكرر أيضاً يستحق فحصاً صحيحاً؛ الشق والبواسير وغيرها تشترك في العرض نفسه.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الشقاق الشرجي نفس البواسير؟",
          a: "لا. الشق تمزق — ألم حاد أثناء التبرز مع قليل من الدم الأحمر الساطع. البواسير وسائد متورمة تنزف عادةً أكثر وتؤلم أقل. طرق العلاج مختلفة، ولهذا يهم التقييم.",
        },
        {
          q: "هل يلتئم دون جراحة؟",
          a: "أغلب الشقوق الحادة نعم — بالألياف، البراز الطري، الحمامات الدافئة، ودورة قصيرة من الكريم. الجراحة للحالات التي تبقى مؤلمة أو تتكرر رغم العناية الصحيحة.",
        },
        {
          q: "متى أزور الجراح؟",
          a: "ألم أو نزيف أكثر من بضعة أسابيع، شق يتكرر، حمى أو تورم قرب الشرج، أو أي شك في التشخيص — كلها تستحق زيارة. التقييم المبكر يعني علاجاً أبسط عادةً.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "ألم مع نزيف يستحق فحصاً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "شەقبووونی کۆم — نیشانەکان، چارەسەر، و کاتی شیاکردنەوە",
      metaDescription:
        "شەقبووونی کۆم برینێکی بچووکە کە پیساییکردن دەکاتە ئاگردار — و زۆربەیان بەبێ نەشتەرگەری شیا دەبنەوە. چارەسەری یەکەم هەنگاو، کەی نەشتەرگەری سودی دەبێت، و نیشانەکانی ئاگداری — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "شەقبووونی کۆم — برینێکی بچووک، ئاگرێکی زۆر راستەقینە",
      dek: "خوێنی سووری تازە لەسەر کاغەز و ئاگری توند لە کاتی پیساییکردندا زۆرجار واتای شەقبووونی کۆم دەدەن — چارەسەری هەیە، و شایانی چارەسەری دروستە.",
      sections: [
        {
          h2: "شەقبووونی کۆم چییە",
          paras: [
            "شەقبووونی کۆم برینێکی بچووکە لە پەردهی ناو رێگای کۆمدا، زۆرجار دوای پیساییی سروشت یان پێستاندن. لە کاتی پیساییکردن و دوایی توند ئاگر دەکات، و زۆرجار کەمێک خوێنی سووری تازە لەسەر کاغەز دیار دەبێت.",
            "مایەسیری نییە. مایەسیری (خوێنڕەکەن) زۆرجار زیاتر خوێن دەدات و کەمتر ئاگر دەکات؛ شەقبووونی کۆم زۆر ئاگر دەکات و کەمتر خوێن دەدات. کششی دەوروبەری برینەکە ئەوەیە کە نایەڵێت شیا بێتەوە — بۆیە پچڕاندنی ئەو دەورەیە گرنگە، نەک تەنها بەسەرخەستنی ئاگر.",
          ],
        },
        {
          h2: "چارەسەری یەکەم هەنگاو",
          paras: [
            "زۆربەی شەقبووونە تازەکان لە ماوەی چەند هەفتەیەکدا بە چارەسەری سادە شیا دەبنەوە: ریشا و ئاو بۆ نەرمکردنەوەی پیسایی، دوورکەوتنەوە لە پێستاندن و نیشتنی درێژ لەسەر رۆژوور، گاوەنی گەرمی ئاو، و ماوەی کورتی کرێمی پاراستن. ئەمە چارەسەری راستە، نە دستکەشان.",
            "قەبووڵبوونی پشتی برینەکە ئامانجی راستەقینەیە — شەقبووونێک کە بەبێ پیساییی نەرم و بەردەوام چارەسەری بکرێت دووبارە دەبێتەوە.",
          ],
        },
        {
          h2: "کەی نەشتەرگەری بیر دەکرێتەوە",
          paras: [
            "ئەگەر شەقبووونەکە زیاتر لە ٦–٨ هەفتە ئاگردار بمێنێتەوە سەرەوەی چارەسەری دروست، یان بەردەوام دەگەڕێتەوە، نەشتەرگەرییەکی بچووک دەتوانێت ئەو دەورەیە بشکێنێت. دەرکردنی برین و کورتکردنەوەی ماسولکە، بە شێوازی ئاسایی یان بە لەیزەر، هەڵبژاردەکانی ستانداردن — زۆرجار هەمان رۆژ.",
            "نیشانەکانی ئاگداری کە هەڵسەنگاندنی خێرا دەوێن: تا، وەرمکردن، زیادبوونی ئاگر، یان کۆکردنەوە لە دەوروبەری کۆم — لەوانەیە کۆت یان ناسور دەدرێت. خوێنەکەی بەردەوامیش شایانی سەیرکردنەوەی راستە؛ شەقبووون، مایەسیری، و شتی تر هەمووی ئەم نیشانەیانە هەیە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا شەقبووونی کۆم هەمان مایەسیرییە؟",
          a: "نەخێر. شەقبووون برینێکە — ئاگری توند لە کاتی پیساییکردندا لەگەڵ کەمێک خوێنی سووری تازە. مایەسیری خوێنڕەکانی وەرمکراون کە زۆرجار زیاتر خوێن دەدەن و کەمتر ئاگر دەکەن. رێگاکانی چارەسەر جیاوازن، بۆیە هەڵسەنگاندنەکە گرنگە.",
        },
        {
          q: "ئایا بەبێ نەشتەرگەری شیا دەبێتەوە؟",
          a: "زۆربەی شەقبووونە تازەکان بەڵێ — بە ریشا، پیساییی نەرم، گاوەنی گەرم، و ماوەی کورتی کرێم. نەشتەرگەری بۆ ئەو دۆخانەیە کە ئاگردار دەمێنێتەوە یان دووبارە دەبێتەوە سەرەوەی چارەسەری دروست.",
        },
        {
          q: "کەی بچم نزیکی نەشتەرگەر؟",
          a: "ئاگر یان خوێنەکەی زیاتر لە چەند رۆژێک، شەقبووونێکی دووبارەبووەوە، تا یان وەرمکردن لە دەوروبەری کۆم، یان هەر گومانێک دەربارەی دیاریکردنەوە — هەمووی شایانی سەردانن. هەڵسەنگاندنی زوو زۆرجار چارەسەری سادەتر دەهێنێت.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "ئاگر لەگەڵ خوێن شایانی سەیرکردندایە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
];
