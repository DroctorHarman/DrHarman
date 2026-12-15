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
            "مێش (شەبەکە) پشتگیرییەکی بەردەوام و نەرمە — وەک ستۆنی — کە دیواری سک بەهێز دەکاتەوە لەو شوێنەی فتقی سەرمیزەلان دەرکەوت. لە چاککردنەوەی فتقی سەرمیزەلاندا لە هەردوو تەکنیکی بە شێوازی کرانەوە و کلیلچی (لاپرۆسکۆپ) بەکاردێت، و سەرەکیترین هۆکاری ئەوەیە ئاستی دووبارەبوونەوە زۆر کەم بووەتەوە.",
            "بە بێ کێشە دادەنرێت، و لە ماوەی چەند هەفتەیەکدا لەگەڵ بافتەکە تێدەچێت. مێژووی نێودەوڵەتی مێشی پێوەنداری کوالیتی لە چاککردنەوەی فتقدا درێژ و ئارامکەرە — نەشتەرگەرەکەت دەبێت بتوانێت جۆری بەکارهێنراو و بۆ چی گونجای دۆخی تۆیە بڵێت.",
          ],
        },
        {
          h2: "بە شێوازی کرانەوە یان کلیلچی — مێش لەگەڵ تەکنیکەکە دەچێت",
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
          q: "ئایا چاککردنەوەی کلیلچی لەگەڵ مێش باوترە لە شێوازی کرانەوە؟",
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
        "نەشتەرگەری کلیلچی واتای کارکردن بە برینی بچووک و کامێراوە — لەگەڵ سوودی راستەقینە و سنووری راستەقینە. چۆن کاردەکات، بۆچی گۆڕینەوە بۆ شێوازی کرانەوە بڕیاری پاراستنە، و چاکبوونەوە چۆنە تێبگە. لە رەفتاری دکتۆر هەرمان لە هەولێر.",
      title: "نەشتەرگەری کلیلچی — بەڕاستی چی واتای",
      dek: "هەموو کەس دەڵێت «نەشتەرگەرییە کلیلچییەکە». ئەمە ئەو بەشەیەی ناوەڕۆکەکە بەڕاستی دەیپۆشێت — لەوانەوە ئەو بەشەی هیچ کەس ریکلامی ناکات: گۆڕینەوە.",
      sections: [
        {
          h2: "نەشتەرگەری کلیلچی چۆن کاردەکات",
          paras: [
            "لە نەشتەرگەری لاپرۆسکۆپ (کلیلچیدا)، برینە بچوووەکان کامێرا و ئامرازی باریک دەهێننە ناو؛ نەشتەرگەرەکە بە سەیری شاشەیەک کاردەکات، لەگەڵ کاربن دایئۆکساید کە شوێنی کار لە ناو سک دروست دەکات. برینەکان میلیمەترن، نە سێنتیمەتر — لەوێوە سوودی چاکبوونەوە دێتەوە.",
            "بۆ تورەگە، فتق، زائدە، گەڕانەوەی ترشەلۆکی گەدە و زۆر نەشتەرگەری شێرپەنجە بەکاردێت — و لیستەکە لەگەڵ گەشەی بەڵگە گەشە دەکات. تەکنیکەکە شوێنی بەڵگە و نەخۆشی تۆ دەکەوێت، نە ریکلامەکە.",
          ],
        },
        {
          h2: "گۆڕینەوە بڕیاری پاراستنە، نە سەرکەوتنی نەبوون",
          paras: [
            "هەندێک جار نەشتەرگەرییەکە بە شێوازی کرانەوە تەواو دەکرێت — «گۆڕینەوە». ئەوە روودەدات کاتێک نەخۆشی روون نییە، التهاب توندە، خوێنڕەکەن پێویستی بە رێکخستنی بە شێوازی کرانەوە هەیە، یان پاراستن بە سادەیی دەیوێت. گۆڕینەوە ئەوەیە نەشتەرگەرە وردەبین دەیکات بۆ پاراستنی نەخۆش؛ تۆمار دەکرێت و روون دەکرێتەوە، نە شاردەکرێتەوە.",
            "نەشتەرگەرێک کە هەرگیز ناگۆڕێتەوە یان بە هەڵبژاردنی زۆر تایبەت کاردەکات یان نەیزانێت کەی بوەستێت. لەسەر ئاستی گۆڕینەوە و بیرۆکەکە بپرسە — وەڵامی راستەقینە لەخۆی دەگرێت.",
          ],
        },
        {
          h2: "چاکبوونەوە و سنوورەکان",
          paras: [
            "سوودە ئاساییەکان: ئاگری کەمتر، ماوەی نەخۆشخانەی کورتتر، گەڕانەوەی خێراتر بۆ خواردن و کار، برینی بچووکتر. سنوورش هەیە: هەندێک دۆخ و هەندێان لەش باشتر لە رێگای بە شێوازی کرانەوەوە خزمەت دەکرێن، و هەر نەشتەرگەرییەک هەڕەشە تایبەتی خۆی هەیە کە لە کاتی رەزامەندیدا روون دەکرێتەوە.",
            "چاکبوونەوە تایبەتییە — بەڵام شێوازەکەی دوای کلیلچی بەردەوام خێراترە لە شێوازی کرانەوە بۆ هەمان دۆخ.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا نەشتەرگەری کلیلچی هەمیشە باوترە لە شێوازی کرانەوە؟",
          a: "نەخێر — باوترە لەوانەی بەڵگە و نەخۆشی پشتگیری بکەن. نەشتەرگەری بە شێوازی کرانەوە ئامرازی راست دەمێنێتەوە لە دۆخی دیاریکراودا؛ هەڵبژاردنەکە دەبێت روون بکرێتەوە، نە ئەوەی بکرێتە هەڵسەنگاندن.",
        },
        {
          q: "«گۆڕینەوە بۆ شێوازی کرانەوە» چی واتای؟",
          a: "نەشتەرگەرییەکە بە برینێکی گەورەتر تەواو بووە چونکە پاراستن پێویستی پێی بوو. بڕیاری پاراستنییە کە لە کاتی نەشتەرگەریدا دەکرێت — رەفتاری ناسراو، دوای کات روون دەکرێتەوە.",
        },
        {
          q: "ئایا نەشتەرگەری تورەگە هەمیشە کلیلچییە؟",
          a: "تەنها لە نزیکەی هەموو دۆخێکدا کلیلچی پلان دەکرێت، لەگەڵ کۆمەڵێکی بە شێوازی کرانەوەی پلانکراوی بچووک بەپێی تایبەتمەندییەکانت. پلانەکە و گەڕانەوەکەی پێش نەشتەرگەری گفتوگۆ دەکرێن.",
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
        "فتقی ناوک کردنەوەیەکی بچووکە لە شوێنی ناوک کە ئەگەر گیری بکرێت دەبێتە بۆڵێتەیەکی راستەقینە. چۆن چاک دەکرێتەوە، بە شێوازی کرانەوە یان بە نازوور، و کەی جلییە — لە کلینیکی د. هەرمان لە هەولێر.",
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
            "دۆخی داروخانەیی جیاوازە: ئاگری لەناکاو لە دەرپەڕیوەکە، رشانەوە، رەنگی سوور یان تاریک، یان گرێیەکی رەق و ئاگردار کە ناگەڕێتەوە. ئەوە دەتوانێت واتای رودێکی گیراو یان دەستکەوتوبوو بێت — ئێستا بڕۆ بۆ بەشی فریاکەوتنی، نەک چاوپێکەوتنی کلینیک.",
          ],
        },
        {
          h2: "چاککردنەوەکە و دوایی",
          paras: [
            "فتقی ناوکی بچووک زۆرجار بە نەشتەرگەری بە شێوازی کرانەوە چاک دەکرێتەوە، کردنەوەکە دەگیرێتەوە؛ ئەو گەورەکان یان دووبارەکان زۆرجار بە مێش (شەبەکە) بەهێز دەکرێنەوە. چاککردنەوە بە نازوور (لاپرۆسکۆپ) گونجاوی هەندێک دیارکردن و مێژوویە. بڕیار لە هەڵسەنگاندندا دەکرێت، نەک تەنها لە وێنەیەکەوە.",
            "ئێمە باوترین مێش (شەبەکە)ی بەکوالیتی بەپێی پێوەنەکانی نێودەوڵەتی بەکاردەهێنین — هەم بۆ نەشتەرگەری بە شێوازی کرانەوە و هەم بۆ نازوور. زۆربەی چاککردنەوەکان هەمان رۆژن؛ جوڵەی سووک چەند رۆژێکدا دەستپێدەکات و گەیاندن بۆ چەند هەفتەیەک رێنمایی دەکرێت. پلانی شوێنکەوتن وەک نەشتەرگەرییەکە گرنگە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا فتقی ناوک هەمیشە پێویستی بە نەشتەرگەرییە؟",
          a: "لە پێغەمباراندا کردنەوەکە بە خۆی داناگرێتەوە، بەڵام فتقی بچووکی بێ ئاگر دەکرێت بە ئاسایی چاودێری بکرێت. چاککردنەوە پێشنیار دەکرێت کاتێک گەورە دەبێت، ئاگردار بێت، یان کارەکانت بگرێتەوە — و بە خێرایی کاتێک نیشانەکانی داروخانەیی دیار بن.",
        },
        {
          q: "چاککردنەوەکە بە شێوازی کرانەوەیە یان نازوور؟",
          a: "هەردووکان بەکاردێن. فتقی بچووک زۆرجار بە شێوازی کرانەوەیە؛ گەورەکان یان دووبارەکان لەوانەیە گونجاوی نازوور بن بە مێش. دیارکردن و مێژووت لە هەڵسەنگاندندا بڕیار دەدەن.",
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
            "هەڵسەنگاندنەکە بە ئاراستەی تەواوە: مێژوو و پشکنینی پزیشکی، تاقیکردنەوەی خوێن و پشکنینی میتابۆلیک، دڵ و پشکنینی بێهێنان، و سەردانی پسپۆری خۆراک. رەفتاری خواردن، ئامادەیی بۆ گۆڕان، جگەرەکێشی، و ئەو دەرمانانەی دەخۆیت سەیر دەکەین.",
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
            "شەقبووونی کۆم برینێکی بچووکە لە پەردهی ناو رێگای کۆمدا، زۆرجار دوای پیساییی رەق یان پێستاندن. لە کاتی پیساییکردن و دوایی توند ئاگر دەکات، و زۆرجار کەمێک خوێنی سووری تازە لەسەر کاغەز دیار دەبێت.",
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
  // ── C13 · hiatal hernia & reflux ──
  {
    slug: "hiatal-hernia-symptoms-and-treatment",
    publishedOn: "2026-12-15",
    service: "gi",
    en: {
      metaTitle: "Hiatal Hernia and Acid Reflux: Symptoms and Treatment",
      metaDescription:
        "A hiatal hernia lets the stomach slide upward and acid into the oesophagus. Symptoms, when medicine is enough, and when surgery is the better path — from Dr. Harman's practice in Erbil.",
      title: "Hiatal hernia and acid reflux — when it becomes a surgical question",
      dek: "Heartburn that antacids no longer control is common — and for a specific group, a small keyhole operation changes the game.",
      sections: [
        {
          h2: "What is happening inside",
          paras: [
            "The diaphragm is the breathing muscle separating chest from abdomen; the oesophagus passes through a natural opening in it. In a hiatal hernia that opening widens, and part of the stomach slides upward into the chest.",
            "The result is a valve that no longer closes properly: acid travels back into the oesophagus and causes heartburn, regurgitation, and sometimes cough or disturbed sleep. The sliding type is by far the commonest; the type where the stomach squeezes alongside the oesophagus is rarer but more likely to need surgery.",
          ],
        },
        {
          h2: "When medicine and habits are enough",
          paras: [
            "Most people with reflux manage well without surgery: smaller meals, less late eating, raising the head of the bed, weight reduction where relevant, and medication that lowers stomach acid. An endoscopy is often part of the work-up to check the oesophagus lining and the size of the hernia.",
            "Surgery is not a shortcut past the habits — it is offered when the anatomy itself is the problem.",
          ],
        },
        {
          h2: "When surgery is the better path",
          paras: [
            "Consider a surgical opinion when a large or paraesophageal hernia is present, when regurgitation continues despite proper medication, when swallowing is difficult, when anaemia or bleeding comes from the stomach, or when reflux disturbs breathing or sleep despite treatment.",
            "The operation repairs the opening and restores the valve (fundoplication), usually by keyhole surgery. The opening is most often closed with stitches; mesh is reserved for selected situations. Many people go home within a day or two, return to light activity quickly, and take less acid medicine afterwards — how much less is decided at follow-up, case by case.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does every hiatal hernia need surgery?",
          a: "No. Many are small and controlled with habits and medication. Surgery is recommended when the hernia is large or atypical, or when symptoms stay troublesome despite proper treatment.",
        },
        {
          q: "Is the operation keyhole or open?",
          a: "Usually keyhole (laparoscopic). The repair and the valve reconstruction are done through small ports; open surgery is reserved for unusual anatomy or prior operations that prevent it.",
        },
        {
          q: "Will I come off my reflux medicine?",
          a: "Many people reduce it substantially after a good repair, but no blanket promise is honest. The medication plan is reviewed at follow-up based on how you feel and, where needed, on tests.",
        },
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "Persistent heartburn deserves a straight answer",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الفتق الحجابي وارتجاع المعدة: الأعراض والعلاج",
      metaDescription:
        "الفتق الحجابي يسمح للمعدة بالصعود ويُرجع الحمض إلى المريء. الأعراض، ومتى يكفي الدواء، ومتى تكون الجراحة الطريق الأفضل — من عيادة د. هرمان في أربيل.",
      title: "الفتق الحجابي وارتجاع المعدة — متى يصبح سؤالاً جراحياً",
      dek: "حرقة المعدة التي لم تعد مضادات الحموضة تسيطر عليها شائعة — ولمجموعة محددة، عملية صغيرة بالمنظار تغيّر اللعبة.",
      sections: [
        {
          h2: "ماذا يحدث في الداخل",
          paras: [
            "الحجاب الحاجز عضلة التنفس التي تفصل الصدر عن البطن؛ يمر المريء عبر فتحة طبيعية فيه. في الفتق الحجابي تتسع هذه الفتحة، وتنزلق جزء من المعدة إلى الصدر.",
            "النتيجة صمام لا يُغلق كما ينبغي: يعود الحمض إلى المريء فيسبب حرقة وارتجاع، وأحياناً سعالاً أو اضطراباً في النوم. النوع الانزلاقي هو الأشيع بكثير؛ والنوع الذي تنزلق فيه المعدة بجانب المريء أقدر لكنه أرجح أن يحتاج جراحة.",
          ],
        },
        {
          h2: "متى يكفي الدواء والعادات",
          paras: [
            "أغلب المرضى يتحسنون دون جراحة: وجبات أصغر، تجنب الأكل المتأخر، رفع رأس السرير، خفض الوزن عند الحاجة، ودواء يقلل حمض المعدة. التنظير غالباً جزء من الفحص لفحص بطانة المريء وحجم الفتق.",
            "الجراحة ليست اختصاراً للعادات — تُطرح عندما يكون التشريح نفسه هو المشكلة.",
          ],
        },
        {
          h2: "متى تكون الجراحة الطريق الأفضل",
          paras: [
            "استشر الجراح عندما يكون الفتق كبيراً أو من النوع المحيط بالمريء، أو يستمر الارتجاع رغم الدواء الصحيح، أو يصبح البلع صعباً، أو يظهر فقر دم أو نزيف من المعدة، أو يعطل الارتجاع التنفس أو النوم رغم العلاج.",
            "العملية تُرمّم الفتحة وتستعيد وظيفة الصمام (لف المعده)، عادةً بالمنظار. تُغلق الفتحة غالباً بالغرز؛ والشبكة للحالات المختارة. كثير من المرضى يغادرون خلال يوم أو يومين ويعودون للنشاط الخفيف — وكم يقل الدواء يُقرر عند المتابعة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل كل فتق حجابي يحتاج جراحة؟",
          a: "لا. كثير منها صغير ويُتحكم به بالعادات والدواء. تُنصح الجراحة عندما يكون الفتق كبيراً أو غير معتاد، أو تبقى الأعراض مزعجة رغم العلاج الصحيح.",
        },
        {
          q: "هل العملية بالمنظار أم مفتوحة؟",
          a: "عادةً بالمنظار. الإصلاح واستعادة الصمام يتم عبر فتحات صغيرة؛ الجراحة المفتوحة للتشريح غير المعتاد أو العمليات السابقة التي تمنع المنظار.",
        },
        {
          q: "هل أتوقف عن دواء الارتجاع؟",
          a: "كثير من المرضى يقللونه بشكل كبير بعد إصلاح جيد، لكن لا وعد مطلق صادق. يُراجع الدواء عند المتابعة حسب حالتك والفحوص عند الحاجة.",
        },
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "حرقة مستمرة تستحق إجابة صريحة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە — نیشانەکان و چارەسەر",
      metaDescription:
        "فتقی ناوپەنچک رێگا دەدات گەدەکە سەرەوە بچێت و ترشە بگەڕێتەوە بۆ ناو دەم. نیشانەکان، کاتێک دەرمانەکەسە، و کاتێک نەشتەرگەری رێگایەکی باشترە — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "فتقی ناوپەنچک و گەڕانەوەی ترشەلۆکی گەدە — کەی دەبێتە پرسیاری نەشتەرگەری؟",
      dek: "ترشێتی لە دەمدا کە بە دەرمانی ترشەش داناگرێتەوە ئاسایییە — و بۆ کۆمەڵێکی دیاریکراو، نەشتەرگەرییەکی بچووک بە نازوور کارەکە دەگۆڕێت.",
      sections: [
        {
          h2: "ناوەوە چی روودەدات",
          paras: [
            "ناوپەنچکە ماسولکەی هەناسەدانە کە سینگ لە سک جیا دەکات؛ دەرگای خواردن لە کونێکی سروشتی لێدەبەزێت. لە فتقی ناوپەنچکدا — یان بە ناوی تر «فتقی دەرچەوانەی گەدە» — ئەو کونە فراوانتر دەبێت و بەشێک لە گەدە سەرەوە دەچێتە ناو سینگ.",
            "ئەنجام: دەرگایەک کە بە باشی داناگرێتەوە — ترشە دەگەڕێتەوە بۆ ناو دەم و ترشێتی لە دەمدا، گەڕانەوەی خواردن، و هەندێک جار تووکە یان پریشانی خەو دروست دەکات. جۆری لێدانی باوترینە؛ جۆری تر کەمترە بەڵام زیاتر پێویستی بە نەشتەرگەری هەیە.",
          ],
        },
        {
          h2: "کاتێک دەرمان و رەفتارەکان بەسە",
          paras: [
            "زۆربەی خەڵکی بەبێ نەشتەرگەری دەستپێدەکەن: خواردنی کەمتر و نەک دوای کاتی خەو، بەرزکردنەوەی سەری نۆ، کەمکردنەوەی کێش کاتێک گونجاو بێت، و دەرمانی کەمکەرەوەی ترشە. ئەندۆسکۆپی زۆرجار بەشێکە لە پشکنین بۆ سەیرکردنەوەی پەردهی دەم و قەبارەی فتقەکە.",
            "نەشتەرگەری رێگای کورتکراوەیەکی دەوری رەفتارەکان نییە — کاتێک پێشنیار دەکرێت کە لەەندەکە خۆی کێشەکەیە.",
          ],
        },
        {
          h2: "کەی نەشتەرگەری رێگایەکی باشترە",
          paras: [
            "بیر لە سەردانی نەشتەرگەر بکەوە کاتێک فتقێکی گەورە یان دەرچەوانەی هەبێت، گەڕانەوەی خواردن بەردەوام بمێنێتەوە سەرەوەی دەرمانی دروست، سەختی دەرەکردن هەبێت، کەمی خوێن یان خوێنەکە لە گەدەوە بێت، یان گەڕانەوەی ترشەلۆکی گەدە هەناسەدان یان خەو لەبیر بکات سەرەوەی چارەسەر.",
            "نەشتەرگەرییەکە کونەکە دەگاتەوە و دەرگاکە دەگەڕێنێتەوە (فندۆپلیکەیشن)، زۆرجار بە نازوور (لاپرۆسکۆپ). کونەکە زۆرجار بە دوور دەگیرێتەوە و مێش (شەبەکە) تەنها لە دۆخە تایبەتەکاندا بەکاردێت. زۆربەی خەڵکی یەک یان دوو رۆژ دەچنە ماڵەوە و بە خێرایی بەسەر جوڵەی سووک دەکەون — و چەند دەرمانی ترشەکە کەم دەکرێتەوە لە شوێنکەوتندا دیار دەبێت.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا هەموو فتقی ناوپەنچک پێویستی بە نەشتەرگەرییە؟",
          a: "نەخێر. زۆریان بچووکن و بە رەفتار و دەرمان دەکرێن. نەشتەرگەری پێشنیار دەکرێت کاتێک فتقەکە گەورە یان نائاسایی بێت، یان نیشانەکان سەرەوەی چارەسەری دروست بەردەوام بن.",
        },
        {
          q: "نەشتەرگەرییەکە نازوورە یان بە شێوازی کرانەوە؟",
          a: "زۆرجار نازوور (لاپرۆسکۆپ). چاککردنەوەکە و گەڕاندنەوەی دەرگا لە رێگای کونی بچووکەوە ئەنجام دەدرێت؛ نەشتەرگەری بە شێوازی کرانەوە بۆ دیارکردنی نائاسایی یان نەشتەرگەری پێشوو کە نازوور رێگری دەکات.",
        },
        {
          q: "ئایا لە دەرمانی ترشە دەکەمەوە؟",
          a: "زۆربەی خەڵکی دەرمانەکە زۆر کەم دەکەنەوە دوای چاککردنەوەیەکی باش، بەڵام بەڵێنی گشتی راستەقینە نییە. پلانی دەرمان لە شوێنکەوتندا دووبارە سەیر دەکرێت.",
        },
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "ترشێتی بەردەوام شایانی وەڵامێکی راستە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C14 · diet after bariatric surgery ──
  {
    slug: "diet-after-bariatric-surgery",
    publishedOn: "2026-12-15",
    service: "bariatric",
    en: {
      metaTitle: "Diet After Bariatric Surgery: Stages and the Rules That Last",
      metaDescription:
        "The weeks after weight-loss surgery follow a staged diet — and the habits that last matter more than any single rule. Protein, vitamins, and how to eat well — from Dr. Harman's practice in Erbil.",
      title: "Diet after bariatric surgery — stages, rules, and the long game",
      dek: "The operation changes the anatomy; the diet is what turns it into a lasting result. Here is how the weeks unfold.",
      sections: [
        {
          h2: "The first weeks",
          paras: [
            "Every programme stages the diet: clear liquids first, then full liquids, then purée, then soft food, and finally regular textures — usually over four to six weeks. Sips, not gulps; no straws; stop at the first sign of fullness. The stages protect the healing while new habits form.",
            "Your discharge plan is specific to your operation and your progress — follow it rather than a generic internet schedule.",
          ],
        },
        {
          h2: "The rules that last",
          paras: [
            "Protein comes first at every meal, for life. Vitamins and minerals are daily — blood tests at follow-up keep the plan honest. Drink between meals rather than with them, eat slowly, and chew thoroughly.",
            "Sugar-heavy foods and drinks can cause dumping: sweating, dizziness, and cramps soon after eating. Alcohol is absorbed differently after these operations — treat it with respect. These rules are not temporary; they are the operation's long-term partner.",
          ],
        },
        {
          h2: "When it goes off track",
          paras: [
            "Persistent vomiting, inability to drink, or pain after eating means contact with the clinic promptly — most early problems are simple when caught early.",
            "Weight regain months or years later is common enough to plan for, not to be ashamed of: dietitian review, protein and habit reset, and a look at medications and anatomy usually put things back on course. Support is part of the programme, not a failure of it.",
          ],
        },
      ],
      faqs: [
        {
          q: "How much protein should I eat?",
          a: "The target is set by your team for your operation and body — but the durable rule is simpler: protein first at every meal. Your dietitian turns the rule into numbers at follow-up.",
        },
        {
          q: "Are the vitamins really for life?",
          a: "Yes. These operations change absorption permanently, so supplements and yearly blood tests are part of the treatment — the same way glasses are part of seeing clearly.",
        },
        {
          q: "What happens if I eat something sweet?",
          a: "Many people get dumping symptoms — sweating, dizziness, cramps — after sugar-heavy foods. It is uncomfortable rather than dangerous, and it is also the body's way of teaching the new limits.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "The diet is half the operation",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "النظام الغذائي بعد جراحة السمنة: المراحل والقواعد الدائمة",
      metaDescription:
        "أسابيع بعد جراحة إنقاص الوزن تتبع نظاماً غذائياً على مراحل — والعادات التي تدوم أهم من أي قاعدة واحدة. البروتين، الفيتامينات، وكيف تأكل جيداً — من عيادة د. هرمان في أربيل.",
      title: "النظام الغذائي بعد جراحة السمنة — مراحل، قواعد، ولعبة طويلة",
      dek: "العملية تغيّر التشريح؛ والنظام الغذائي هو ما يحوّلها إلى نتيجة دائمة. هكذا تمضي الأسابيع.",
      sections: [
        {
          h2: "الأسابيع الأولى",
          paras: [
            "كل برنامج يقسم النظام إلى مراحل: سوائل صافية أولاً، ثم سوائل كاملة، ثم مهروس، ثم طعام طري، وأخيراً القوام المعتاد — عادةً خلال أربعة إلى ستة أسابيع. رشفات لا جرعات؛ بلا قش؛ وتوقف عند أول شبع. المراحل تحمي الالتئام بينما تتشكّل العادات الجديدة.",
            "خطة الخروج خاصة بعملك وتقدمك — اتبعها لا جدولاً عاماً من الإنترنت.",
          ],
        },
        {
          h2: "القواعد التي تدوم",
          paras: [
            "البروتين أولاً في كل وجبة، مدى الحياة. الفيتامينات والمعادن يومية — والتحاليل عند المتابعة تبقي الخطة صادقة. اشرب بين الوجبات لا معها، وكَل ببطء وبمضغ جيد.",
            "الأطعمة والمشروبات الغنية بالسكر قد تسبب الهبوط (ال dumping): تعرق، دوخة، وتشنجات قريباً بعد الأكل. الكحول يُمتص بشكل مختلف بعد هذه العمليات — تعامل معه باحترام. هذه القواعد ليست مؤقتة؛ إنها شريك العملية طويل الأمد.",
          ],
        },
        {
          h2: "عندما تتعثر الأمور",
          paras: [
            "القيء المستمر، أو العجز عن الشرب، أو الألم بعد الأكل يعني تواصلاً سريعاً مع العيادة — أغلب المشاكل المبكرة بسيطة إذا أُخذت مبكراً.",
            "استرجاع الوزن بعد أشهر أو سنوات شائع بما يكفي للتخطيط له لا للخجل منه: مراجعة أخصائي التغذية، إعادة ضبط البروتين والعادات، ونظرة على الأدوية والتشريح — دعم جزء من البرنامج لا فشل فيه.",
          ],
        },
      ],
      faqs: [
        {
          q: "كم بروتين آكل؟",
          a: "الهدف يحدده فريقك لعملك وجسمك — لكن القاعدة الدائمة أبسط: البروتين أولاً في كل وجبة. أخصائي التغذية يحوّل القاعدة إلى أرقام عند المتابعة.",
        },
        {
          q: "هل الفيتامينات فعلاً مدى الحياة؟",
          a: "نعم. هذه العمليات تغيّر الامتصاص بشكل دائم، فالكملات والتحاليل السنوية جزء من العلاج — كالنظارات جزء من الرؤية الواضحة.",
        },
        {
          q: "ماذا لو أكلت شيئاً حلواً؟",
          a: "كثير من المرضى يحصلون على أعراض الهبوط — تعرق، دوخة، تشنجات — بعد الأطعمة الغنية بالسكر. إنه مزعج أكثر منه خطير، وهو أيضاً طريقة الجسم لتعليم الحدود الجديدة.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "النظام الغذائي نصف العملية",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "رێژخواردن دوای نەشتەرگەری گاژە — قۆناغەکان و یاساکانی درێژخایەن",
      metaDescription:
        "هەفتەکانی دوای نەشتەرگەری کەمکردنەوەی کێش شوێنی رێژخواردنێکی قۆناغ بە قۆناغ دەکەون — و ئەو رەفتارانەی بەردەوام دەکەیت زیاتر لە هەر یاسایەک گرنگن. پڕۆتین، ڤیتامین، و چۆن باش بخۆیت — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "رێژخواردن دوای نەشتەرگەری گاژە — قۆناغەکان و یاساکانی درێژخایەن",
      dek: "نەشتەرگەرییەکە لەەندەکەت دەگۆڕێت؛ ئەو رێژخواردنەیە کە بەردەوام دەکەیت ئەنجامەکە بەردەوام دەکاتەوە. ئەوە چۆن هەفتەکان دەپچن.",
      sections: [
        {
          h2: "هەفتەکانی یەکەم",
          paras: [
            "هەموو پرۆگرامێک رێژخواردنەکە بە قۆناغ دەدات: سەرەتا خواردنەوەی روون (ئاو و شەربەتی سووک)، پاشان خواردنەوەی تەواو، پاشان هەڵکەندراو، پاشان نەرم، و لە کۆتاییدا خواردنی ئاسایی — زۆرجار لە ماوەی چوار تا شەش هەفتەدا. وەک رزگە نەک وەک کوتە؛ بەبێ نی؛ و لە یەکەم هەستی پڕ بووندا بوەستە. ئەو قۆناغانە چاکبوونەوەکە پاراست دەکەن کاتێک رەفتاری نوێ دەدرێت.",
            "پلانی دەرچوونەکەت تایبەتە بە نەشتەرگەرییەکەت و پێشکەوتنەکەت — شوێنی بکە، نەک پلانێکی گشتیی ئێنتەرنێت.",
          ],
        },
        {
          h2: "یاساکانی درێژخایەن",
          paras: [
            "پڕۆتین لە یەکەمی هەر خواردنێکدایە، بۆ هەمیشە. ڤیتامین و کانزا رۆژانەن — پشکنینی خوێن لە شوێنکەوتندا پلانەکە راستەقینە دەهێڵتەوە. ئاو لە نێوان خواردنەکان بنۆشە نەک لەگەڵیان، بە هێواشی بخۆ و بە باشی بچەشنە.",
            "خواردن و خواردنەوەی پڕ لە شەکر دەتوانێت دەرچوون دروست بکات: خۆزی، سەرگێژی، و ئاگری چەماوەی لە دوای خواردن. مادەی سەرکەوتوو جیاواز دەوێنرێت دوای ئەم نەشتەرگەرییانە — بە رێزی لەگەڵیدا بکەوە. ئەم یاسانە کاتی نییەن؛ هاوبەشی نەشتەرگەرییەکەن بۆ ماوەی درێژ.",
          ],
        },
        {
          h2: "کاتێک شت لە رێ دەکەوێت",
          paras: [
            "رشانەوەی بەردەوام، نەتوانین خواردنەوە، یان ئاگر دوای خواردن واتای پەیوەندی خێرا بە کلینیکە — زۆربەی کێشەکانی سەرەتا ئاسایین کاتێک زوو بگیرێنەوە.",
            "گەڕانەوەی کێش چەند مانگێک یان ساڵێک دوای کار زۆرتر لەوەیە کە بۆی پلان بکەیت، نەک بۆ شەرم: سەردانی پسپۆری خۆراک، رێکخستنەوەی پڕۆتین و رەفتار، و سەیرکردنی دەرمان و لەەندەکە زۆرجار شتەکان دەگەڕێنێتەوە بۆ رێگا. پاڵپشتی بەشێکە لە پرۆگرامەکە، نەک شکستی.",
          ],
        },
      ],
      faqs: [
        {
          q: "چەند پڕۆتین بخۆم؟",
          a: "ئامانجەکە بەپێی تیمەکەت بۆ نەشتەرگەرییەکەت و لەشەکەت دیار دەکرێت — بەڵام یاسای بەردەوامەکە هێنەشترە: پڕۆتین لە یەکەمی هەر خواردنێک. پسپۆری خۆراکەکە یاساکە دەیگۆڕێت بۆ ژمارە لە شوێنکەوتندا.",
        },
        {
          q: "ئایا ڤیتامینەکان بەڕاستی بۆ هەمیشەن؟",
          a: "بەڵێ. ئەم نەشتەرگەرییانە وەرگرتن بە شێوەیەکی بەردەوام دەگۆڕن، بۆیە تەواوکەرەوەکان و تاقیکردنەوەی ساڵانەی خوێن بەشێکن لە چارەسەر — وەک چاوی لێکراو بەشێکە لە بینینی روون.",
        },
        {
          q: "ئەگەر شتێکی شیرین بخۆم چی روودەدات؟",
          a: "زۆربەی خەڵکی نیشانەکانی دەرچوون دەبینن — خۆزی، سەرگێژی، ئاگری چەماوە — دوای خواردنی پڕ لە شەکر. ناخۆشە بەڵام نەک ترسناک، و هەروەها شێوازی لەشە بۆ فێرکردنی ئەو سنوورانەی نوێیە.",
        },
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "رێژخواردن نیوەی نەشتەرگەرییەکەیە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C15 · rectal bleeding ──
  {
    slug: "rectal-bleeding-when-to-worry",
    publishedOn: "2026-12-15",
    service: "colorectal",
    en: {
      metaTitle: "Rectal Bleeding: Causes, and When It Needs a Surgeon",
      metaDescription:
        "Blood on the paper is usually piles or a fissure — but the pattern tells which it is, and some patterns need a proper look. From Dr. Harman's colorectal practice in Erbil.",
      title: "Rectal bleeding — what the pattern tells us",
      dek: "Bright red on the paper, blood in the bowl, or dark stools — where the blood is and what it looks like narrows the cause fast.",
      sections: [
        {
          h2: "The usual causes",
          paras: [
            "Most rectal bleeding is benign: piles (haemorrhoids) usually bleed bright red without much pain; an anal fissure bleeds less but hurts sharply; polyps and inflammation of the colon can bleed too. Blood only on the paper behaves differently from blood mixed into the stool — and dark, tarry stools point to bleeding higher up.",
            "The colorectal exam covers this whole map: piles, fissure, fistula, pilonidal disease, and the colon above — and the pattern of the bleeding is the first clue to which it is.",
          ],
        },
        {
          h2: "When it needs a proper look",
          paras: [
            "Get it checked — not assumed — when bleeding recurs, when bowel habits change, when there is weight loss or anaemia, when there is a family history of colon cancer, or simply when you are past 40–45 and it has never been assessed. A short clinic visit and, where indicated, a colonoscopy answer the question properly.",
            "'It is probably piles' is fine once; as a permanent assumption it is how problems get missed.",
          ],
        },
        {
          h2: "The emergency pattern",
          paras: [
            "Go to the emergency department now for: heavy bleeding, black tarry stools, fainting or severe dizziness, pain with fever and swelling near the anus, or a hard lump that appears at the anus. Several of these are measured in hours.",
            "Bring what you can describe: when it started, what the blood looks like, and any medicines — blood thinners especially.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is bright red blood always piles?",
          a: "Usually, but not always — fissures, polyps and colitis bleed bright red too. The pattern (pain, timing, surface vs mixed) and an exam tell them apart.",
        },
        {
          q: "Do I need a colonoscopy for every bleed?",
          a: "No — a first bright bleed in a young person with clear piles often needs only an exam. Recurrent bleeding, age over 40–45, changed habits or anaemia tip the balance toward a colonoscopy.",
        },
        {
          q: "What happens at the visit?",
          a: "A focused history, an exam of the anal area, and often a simple look inside — then a plan: treatment for piles or fissure, or a scope to check the colon. Most visits end with a clear answer.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "Bleeding always deserves an explanation",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "نزيف المستقيم: الأسباب، ومتى يحتاج جراحاً",
      metaDescription:
        "الدم على الورق عادةً بواسير أو شقاق — لكن النمط يحدد أيهما، وبعض الأنماط تحتاج فحصاً حقيقياً. من عيادة د. هرمان للأمراض القولونية في أربيل.",
      title: "نزيف المستقيم — ما الذي يخبرنا به النمط",
      dek: "دم أحمر ساطع على الورق، دم في المرحاض، أو براز داكن — أين الدم وكيف يبدو يضيّق السبب بسرعة.",
      sections: [
        {
          h2: "الأسباب المعتادة",
          paras: [
            "أغلب نزيف المستقيم حميد: البواسير تنزف أحمر ساطع دون ألم كبير؛ الشقاق الشرجي ينزف أقل لكنه يؤلم حاداً؛ السلائل والتهاب القولون قد ينزفان أيضاً. الدم على سطح البراز يختلف عن الدم المختلط به — والبراز الداكن القاري يشير إلى نزيف أعلى.",
            "الفحص القولوني الشرجي يغطي هذه الخريطة كلها: البواسير، الشقاق، الناسور، المرض الشعرية، والقولون أعلاه — ونمط النزيف هو الدليل الأول.",
          ],
        },
        {
          h2: "متى يحتاج فحصاً حقيقياً",
          paras: [
            "افحصه — لا تفترض — عندما يتكرر النزيف، أو تتغير عادات التبرز، أو يظهر فقدان وزن أو فقر دم، أو يوجد تاريخ عائلي لسرطان القولون، أو ببساطة عندما تجاوزت 40–45 ولم يُقيَّم قط. زيارة قصيرة وتنظير القولون عند الإشارة يجيبان بوضوح.",
            "«غالباً بواسير» مقبول مرة؛ كافتراض دائم هكذا تُفوَّت المشاكل.",
          ],
        },
        {
          h2: "نمط الطوارئ",
          paras: [
            "توجّه إلى قسم الطوارئ الآن عند: نزيف حاد، براز داكن قاري، إغماء أو دوخة شديدة، ألم مع حمى وتورم قرب الشرج، أو كتلة صلبة تظهر عند الشرج. عديدة منها تُقاس بالساعات.",
            "أحضر ما تستطيع وصفه: متى بدأ، كيف يبدو الدم، وأي أدوية — مميعات الدم تحديداً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الدم الأحمر الساطع دائماً بواسير؟",
          a: "عادةً نعم، لكن ليس دائماً — الشقاق والسلائل والتهاب القولون ينزفون أحمر ساطع أيضاً. النمط (الألم، التوقيت، سطحي أم مختلط) والفحص يفصلان بينها.",
        },
        {
          q: "هل أحتاج تنظير قولون لكل نزيف؟",
          a: "لا — أول نزيف أحمر ساطع لشخص شاب مع بواسير واضحة غالباً يحتاج فحصاً فقط. التكرار، أو تجاوز 40–45، أو تغير العادات أو فقر الدم يميلان الكفة نحو التنظير.",
        },
        {
          q: "ماذا يحدث في الزيارة؟",
          a: "تاريخ مركّز، فحص للمنطقة الشرجية، وغالباً نظرة بسيطة إلى الداخل — ثم خطة: علاج للبواسير أو الشقاق، أو تنظير لفحص القولون. أغلب الزيارات تنتهي بإجابة واضحة.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "النزيف يستحق تفسيراً دائماً",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "خوێن لە کۆم و رێکە — هۆکارەکان و کاتی سەردانی نەشتەرگەر",
      metaDescription:
        "خوێن لەسەر کاغەز زۆرجار مایەسیری یان شەقبووونی کۆمە — بەڵام شێوازەکە دیاری دەکات کامییە، و هەندێک شێواز پێویستیان بە سەیرکردنەوەی راستە. لە بەشی کۆم و رێکەی د. هەرمان لە هەولێر.",
      title: "خوێن لە کۆم و رێکە — ئەو شێوازەی نیشانەکە دەیبڵێت",
      dek: "خوێنی سووری تازە لەسەر کاغەز، خوێن لە ناو تەرازوو، یان پیسایی رەنگ تۆخ — شوێن و شێوازی خوێنەکە هۆکارەکە بە خێرایی دەدایە نێوان.",
      sections: [
        {
          h2: "هۆکارە ئاساییەکان",
          paras: [
            "زۆربەی خوێنی کۆم و رێکە سەلامەتییە: مایەسیری (خوێنڕەکەن) زۆرجار خوێنی سووری تازە دەدات بەبێ ئاگری زۆر؛ شەقبووونی کۆم کەمتر خوێن دەدات بەڵام بە توندی ئاگر دەکات؛ پۆلیپ و هەوکردنی کۆڵۆنیش دەتوانن خوێن بدەن. خوێنی سەرەوەی پیسایی جیاوازە لە خوێنەکەی تێکەڵی پیساییدایە — و پیسایی رەنگ تۆخ نیشانەی خوێنەکەی لە سەرەوەیە.",
            "پشکنینی کۆم و رێکە ئەم نەخۆشییانە هەمووی دەگرێتەوە: مایەسیری، شەقبووونی کۆم، ناسور، کیسەی مووینە (ناسور)، و کۆڵۆنی سەرەوە — و شێوازی خوێنەکە یەکەم ئاماژەیە بۆ ئەوەی کامییە.",
          ],
        },
        {
          h2: "کاتێک پێویستی بە سەیرکردنەوەی راستە",
          paras: [
            "سەیری بکەوە — مەپێشبێتەوە — کاتێک خوێنەکە دووبارە دەبێتەوە، شێوازی پیساییکردن بگۆڕێت، کێشی بەردەوام یان کەمی خوێن هەبێت، مێژووی خێزان بۆ شێرپەنجەی کۆڵۆن هەبێت، یان تەنها لە ٤٠–٤٥ تێپەڕیوت و هەرگیز هەڵسەنگاندن نەکراوە. سەردانێکی کورت و، کاتێک ئاماژە بێت، کۆلۆنۆسکۆپی وەڵامەکە بە روونی دەدەنەوە.",
            "«لەوانەیە مایەسیری بێت» یەک جار باشە؛ وەک بیرکردنەوەی هەمیشەیی ئەو شێوازەیە کە کێشەکان لەدەست دەچن.",
          ],
        },
        {
          h2: "شێوازی داروخانەیی",
          paras: [
            "ئێستا بڕۆ بۆ بەشی فریاکەوتنی بۆ: خوێنبەربوونی زۆر، پیسایی رەنگ تۆخ، بێهۆشبوون یان سەرگێژی توند، ئاگر لەگەڵ تا و وەرمکردن لە دەوروبەری کۆم، یان گرێیەکی رەق کە لە کۆم دەردەکەوێت. زۆربەی ئەمانە بە کاتژمێر دیار دەکرێن.",
            "ئەوە ببهێنە کە دەتوانیت باسی بکەیت: کەی دەستی پێکرد، خوێنەکە چۆن دیارە، و هەر دەرمانێک — بەتایبەتی تەنککەرەوەکانی خوێن.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا خوێنی سووری تازە هەمیشە مایەسیرییە؟",
          a: "زۆرجار بەڵێ، بەڵام نەک هەمیشە — شەقبووونی کۆم، پۆلیپ و هەوکردنی کۆڵۆنیش خوێنی سووری تازە دەدەن. شێوازەکە (ئاگر، کات، سەرەوەی یان تێکەڵ) و پشکنین جیایان دەکەنەوە.",
        },
        {
          q: "ئایا بۆ هەموو خوێنێک پێویستم بە کۆلۆنۆسکۆپییە؟",
          a: "نەخێر — یەکەم خوێنی سووری تازەی گەنجێک لەگەڵ مایەسیریی روون زۆرجار تەنها پشکنینی دەوێت. دووبارەبوونەوە، تێپەڕینی ٤٠–٤٥، گۆڕانی رەفتار یان کەمی خوێن کەفەکە بەرەو کۆلۆنۆسکۆپی دەخات.",
        },
        {
          q: "لە سەردانەکەدا چی روودەدات؟",
          a: "مێژوویەکی تیڕ، پشکنینی ناوچەی کۆم، و زۆرجار سەیرکردنەوەیەکی سادە لە ناوەوە — پاشان پلانێک: چارەسەری مایەسیری یان شەقبووون، یان سەیرکردنەوە بۆ پشکنینی کۆڵۆن. زۆربەی سەردانەکان بە وەڵامێکی روون کۆتایی دەهێنن.",
        },
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "خوێن هەمیشە شایانی روونکردنەوەیە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C16 · appendicitis ──
  {
    slug: "appendicitis-and-appendectomy",
    publishedOn: "2026-12-15",
    service: "gi",
    en: {
      metaTitle: "Appendicitis and Appendectomy: Symptoms, Surgery, Recovery",
      metaDescription:
        "Appendicitis starts as belly pain and becomes a surgical emergency within hours. The classic pattern, how the appendix is removed, and what recovery looks like — from Dr. Harman's practice in Erbil.",
      title: "Appendicitis — the emergency that hides behind ordinary pain",
      dek: "It begins like a stomach ache. The pattern it follows is what tells it apart — and the clock matters.",
      sections: [
        {
          h2: "What appendicitis is",
          paras: [
            "The appendix is a small pouch at the start of the large intestine. When its opening blocks, it swells and inflames — appendicitis — and untreated it can burst, spreading infection through the abdomen.",
            "The classic pattern: pain that starts around the navel and settles in the lower right abdomen, worsens with movement or coughing, and comes with nausea, low appetite, and often a mild fever. Not everyone reads the textbook — which is why new, localising belly pain deserves a real assessment.",
          ],
        },
        {
          h2: "Hours, not days",
          paras: [
            "Appendicitis is measured in hours. If the pattern fits, go to the emergency department — not a tomorrow appointment. A clinical exam, blood tests and usually an ultrasound or CT confirm it; some cases are watched briefly when the picture is unclear, with strict instructions on what change means return.",
            "A burst appendix is a bigger operation, a longer stay, and a harder recovery. Early appendectomy is the simple version of this story.",
          ],
        },
        {
          h2: "The operation and recovery",
          paras: [
            "Appendectomy — removing the appendix — is usually done by keyhole surgery, often as a short stay with same-day or next-day mobilisation. The inflamed appendix comes out; the rest of the bowel is inspected; antibiotics cover the recovery.",
            "Light activity resumes within days; lifting and sport build over two to four weeks. Complications are uncommon when the operation is timely — and the scar is small.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can appendicitis be treated without surgery?",
          a: "Selected, early uncomplicated cases may respond to antibiotics alone, but surgery remains the standard — it removes the problem and prevents the burst. The choice is made in hospital, not at home.",
        },
        {
          q: "How do I tell appendicitis from a stomach bug?",
          a: "A stomach bug hurts everywhere and comes with diarrhoea or vomiting that settles; appendicitis pain localises to the lower right, worsens with movement, and marches on. When in doubt, be assessed — the cost of a visit is small; the cost of waiting is not.",
        },
        {
          q: "How long is recovery after appendectomy?",
          a: "Most people are back to desk work within a week and to sport in two to four weeks, with individual guidance at discharge. Keyhole surgery keeps the discomfort small.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "Localising belly pain deserves an opinion today",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "التهاب الزائدة والاستئصال: الأعراض، الجراحة، التعافي",
      metaDescription:
        "التهاب الزائدة يبدأ كألم بطن ويصبح حالة طارئة جراحية خلال ساعات. النمط الكلاسيكي، كيف تُزال الزائدة، وكيف يبدو التعافي — من عيادة د. هرمان في أربيل.",
      title: "التهاب الزائدة — الطوارئ المختبئة خلف ألم عادي",
      dek: "يبدأ كألم معدة. النمط الذي يتبعه هو ما يفرّق عنه — والساعة تهم.",
      sections: [
        {
          h2: "ما هو التهاب الزائدة",
          paras: [
            "الزائدة كيس صغير عند بداية القولون. عندما ينسد مدخلها تنتفخ وتلتهب — التهاب الزائدة — ودون علاج قد تنفجر وينتشر العدوى في البطن.",
            "النمط الكلاسيكي: ألم يبدأ حول السرة ويستقر في أسفل البطن الأيمن، يزداد مع الحركة أو السعال، ويأتي مع غثيان وفقدان شهية وغالباً حمى خفيفة. ليس كل أحد يقرأ الكتاب المدرسي — ولهذا ألم بطن موضعي جديد يستحق تقييماً حقيقياً.",
          ],
        },
        {
          h2: "ساعات، لا أيام",
          paras: [
            "التهاب الزائدة يُقاس بالساعات. إذا طابق النمط، توجّه إلى قسم الطوارئ — لا موعداً غداً. الفحص السريري والتحاليل وعادةً الموجات أو الأشعة تؤكده؛ بعض الحالات تُراقَب باختصار عندما تكون الصورة غير واضحة، مع تعليمات صارمة.",
            "الزائدة المتفجرة عملية أكبر، إقامة أطول، وتعافي أصعب. الاستئصال المبكر هو النسخة البسيطة من هذه القصة.",
          ],
        },
        {
          h2: "العملية والتعافي",
          paras: [
            "استئصال الزائدة عادةً بالمنظار، غالباً إقامة قصيرة مع حركة في نفس اليوم أو اليوم التالي. تُزال الزائدة الملتهبة؛ يُفحص باقي الأمعاء؛ والمضادات الحيوية تغطي التعافي.",
            "النشاط الخفيف خلال أيام؛ التحول والرياضة تدريجياً خلال أسبوعين إلى أربعة. المضاعفات نادرة عند التوقيت المناسب — والندبة صغيرة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن علاج التهاب الزائدة دون جراحة؟",
          a: "حالات مبكرة مختارة غير معقدة قد تستجيب للمضادات وحدها، لكن الجراحة تبقى المعيار — تزيل المشكلة وتمنع الانفجار. القرار في المستشفى، لا في المنزل.",
        },
        {
          q: "كيف أميّز بين التهاب الزائدة وعُدوى معدية؟",
          a: "العدوى المعدية تؤلم في كل مكان وتأتي بإسهال أو قيء يهدأ؛ ألم الزائدة يتحدد في أسفل الأيمن ويزداد مع الحركة ويستمر. عند الشك، اُفحص — تكلفة الزيارة صغيرة؛ تكلفة الانتظار ليست كذلك.",
        },
        {
          q: "كم يستغرق التعافي بعد الاستئصال؟",
          a: "أغلب المرضى يعودون للعمل المكتبي خلال أسبوع وللرياضة خلال أسبوعين إلى أربعة، بإرشادات فردية عند الخروج. المنظار يبقي الانزعاج صغيراً.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "ألم بطن موضعي يستحق رأياً اليوم",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "هەوکردنی زائیدەی دووایی و دەرخستنی — نیشانەکان، نەشتەرگەری، چاکبوونەوە",
      metaDescription:
        "هەوکردنی زائیدەی دووایی بە ئاگری سک دەستپێدەکات و لە ماوەی چەند کاتژمێرێکدا دەبێتە بۆڵێتەی نەشتەرگەری. شێوازی کلاسیکی، چۆن زائیدەکە دەخرێت، و چاکبوونەوەکە چۆنە — لە کلینیکی د. هەرمان لە هەولێر.",
      title: "هەوکردنی زائیدەی دووایی — بۆڵێتەیەکی فریاکەوتنی کە لە پشتی ئاگری ئاسایی شاردراوە",
      dek: "وەک ئاگری گەدە دەستپێدەکات. ئەو شێوازەی شوێنی دەکات ئەوەیە کە جیای دەکاتەوە — و کات گرنگە.",
      sections: [
        {
          h2: "هەوکردنی زائیدەی دووایی چییە",
          paras: [
            "زائیدەی دووایی کیسەیەکی بچووکە لە سەرەتای ریخۆڵەدا. کاتێک کردنەوەکەی دادەگیرێت، وەردەکات و هەو دەکات — هەوکردنی زائیدەی دووایی — و ئەگەر چارەسەری نەکرێت دەپێچێتەوە و لەناو سکدا بڵاو دەبێتەوە.",
            "شێوازی کلاسیکی: ئاگرێک کە لە دەوروبەری ناوک دەستپێدەکات و لە خوارەوەی راستی سک دانیشێت، لەگەڵ جوڵان یان تووکە زیاد دەبێت، و لەگەڵ دڵتێکچوون و بێ ئیشەتی و زۆرجار تای بەردەوام دێت. هەموو کەسێک ئەو کتێبە نا خوێنێت — و بۆیە ئاگری سکی نوێی ناوچەیی شایانی هەڵسەنگاندنێکی راستە.",
          ],
        },
        {
          h2: "کاتژمێر، نەک رۆژ",
          paras: [
            "هەوکردنی زائیدەی دووایی بە کاتژمێر دیار دەکرێت. ئەگەر شێوازەکە لەگەڵی دەگونجێت، ئێستا بڕۆ بۆ بەشی فریاکەوتنی — نەک چاوپێکەوتنی بەیانی. پشکنینی پزیشکی، تاقیکردنەوەی خوێن و زۆرجار سۆنار یان CT پشتڕاستی دەکەنەوە؛ هەندێک دۆخ بە رێنماییی توند چاودێری دەکرێن کاتێک وێنەکە روون نەبێت.",
            "زائیدەی دووایییەکی پێچراوەوە نەشتەرگەرییەکی گەورەترە، ماندنێکی درێژتر، و چاکبوونەوەیەکی قورستتر. دەرخستنی زوو پێکهاتەی سادەی ئەم چیرۆکەیە.",
          ],
        },
        {
          h2: "نەشتەرگەرییەکە و چاکبوونەوەکە",
          paras: [
            "دەرخستنی زائیدەی دووایی زۆرجار بە نازوور (لاپرۆسکۆپ) ئەنجام دەدرێت، زۆرجار ماندنێکی کورت لەگەڵ جوڵان لە هەمان رۆژ یان رۆژی دووەم. زائیدەی هەوکراوەکە دەخرێت؛ رودەکەکانی تر سەیر دەکرێن؛ و ئەنیتیبیۆتیک چاکبوونەوەکە دەپۆشێت.",
            "جوڵەی سووک لە ماوەی چەند رۆژێکدا دەستپێدەکات؛ گەیاندن و وەرزش لە ماوەی دوو تا چوار هەفتەدا. کێشەکانی دوای کار کەمن کاتێک نەشتەرگەرییەکە بە کات بێت — و برینەکە بچووکە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا هەوکردنی زائیدەی دووایی دەکرێت بەبێ نەشتەرگەری چارەسەر بکرێت؟",
          a: "هەندێک دۆخی زووی نائەنجام دەتوانن بە تەنها ئەنیتیبیۆتیک وەڵام بدەنەوە، بەڵام نەشتەرگەرییەکە ئاسۆیەکە — کێشەکە لادەبات و لە پێچاندنەوە پاراست دەکات. بڕیار لە نەخۆشخانەدا دەکرێت، نەک لە ماڵەوە.",
        },
        {
          q: "چۆن جیاکردنەوەی هەوکردنی زائیدەی دووایی لە نەخۆشیی گەدە؟",
          a: "نەخۆشیی گەدە لە هەموو شوێنێک ئاگر دەکات و لەگەڵ پیسایی یان رشانەوە دێت کە دەشارێتەوە؛ ئاگری زائیدە لە خوارەوەی راست دانیشێت، لەگەڵ جوڵان زیاد دەبێت، و بەردەوام دەبێت. کاتێک گومانت هەیە، بەرەو هەڵسەنگاندن — تێچوونی سەردانەکە بچووکە؛ تێچوونی چاوەڕێکردن نییە.",
        },
        {
          q: "چاکبوونەوەکە دوای دەرخستن چەند کاتە؟",
          a: "زۆربەی خەڵکی لە ماوەی هەفتەیەکدا بۆ کاری دانیشتوو و لە ماوەی دوو تا چوار هەفتەدا بۆ وەرزش دەگەڕێنەوە، بە رێنماییی تایبەت لە کاتی دەرچووندا. نازوور ئاگرەکە بچووک دەهێڵێتەوە.",
        },
      ],
      guideLinks: ["gi"],
      ctaTitle: "ئاگری سکی ناوچەیی شایانی بۆچۆنەی ئێستا",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C17 · breast self-check & early detection ──
  {
    slug: "breast-self-check-and-early-detection",
    publishedOn: "2026-12-15",
    service: "breast",
    en: {
      metaTitle: "Breast Self-Check and Early Detection: What to Look For",
      metaDescription:
        "Most breast lumps are benign — and finding change early is what keeps the options wide. How to check yourself, what changes matter, and when to get scanned. From Dr. Harman's breast practice in Erbil.",
      title: "Breast self-check — ten minutes that keep your options wide",
      dek: "The point of checking is not to find cancer. It is to know your normal — so that change stands out.",
      sections: [
        {
          h2: "How to check",
          paras: [
            "Once a month, a few days after your period ends — or a fixed date if you no longer menstruate. Look in the mirror: skin dimpling, nipple retraction, new asymmetry. Then feel each breast and the armpit with flat fingers, in small circles, covering the whole area.",
            "You are learning your normal: texture, tenderness, what changes with your cycle. Most women have lumpier texture before their period — that pattern is normal for them.",
          ],
        },
        {
          h2: "What changes deserve a visit",
          paras: [
            "A new lump or a lump that feels different from your usual texture; skin dimpling or an orange-peel look; nipple discharge that is spontaneous or bloody; a retracted nipple that was not retracted before; a persistent localised pain; a new lump in the armpit. Any of these — see a surgeon, not a search engine.",
            "Most turn out benign: cysts, fibroadenomas, hormonal change. The visit is what tells which — self-check does not diagnose, it directs.",
          ],
        },
        {
          h2: "Scanning and the bigger picture",
          paras: [
            "After the clinical exam, imaging is chosen for your age and picture: ultrasound is the first tool in younger breasts, mammography is added with age, and a biopsy is only taken when the imaging says it is worth taking. Step by step — no leap to worst case.",
            "Early detection is the theme of the whole breast service here: most breast cancers found early are treatable, and treatment is wider when found early. That is the entire argument for the ten minutes a month.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do I really need to self-check if I have no family history?",
          a: "Yes — most breast cancer patients have no family history. Knowing your normal is useful for everyone; it is not about fear, it is about familiarity.",
        },
        {
          q: "A lump appeared and it hurts — is that cancer?",
          a: "Painful lumps are usually cysts or hormonal change, and cancer is often painless — but neither rule is safe alone. New or changing findings deserve a clinical exam and, where indicated, a scan.",
        },
        {
          q: "When should scanning start?",
          a: "Screening schedules vary with age and risk; many programmes start around 40. Your surgeon sets the right schedule for your age, your breasts, and your family history at the visit.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "Knowing your normal is the whole strategy",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "الفحص الذاتي للثدي والكشف المبكر: ما الذي تبحث عنه",
      metaDescription:
        "أغلب كتل الثدي حميدة — ومعرفة التغيير مبكراً هو ما يبقي الخيارات واسعة. كيف تفحصين نفسك، أي التغييرات تهم، ومتى تُصوَّرين. من عيادة د. هرمان للثدي في أربيل.",
      title: "الفحص الذاتي للثدي — عشر دقائق تبقي خياراتك واسعة",
      dek: "الفحص ليس للعثور على السرطان. بل لتعرفي الطبيعي عندك — فيبرز التغيير.",
      sections: [
        {
          h2: "كيف تفحصين نفسك",
          paras: [
            "مرة شهرياً، بعد أيام من انتهاء الدورة — أو تاريخ ثابت إن لم تعد لديك دورة. انظري في المرآة: تجعد الجلد، انحسار الحلمة، عدم تناظر جديد. ثم احسسي كل ثدي والإبط بأصابع مسطحة، بدوائر صغيرة، تغطين المنطقة كلها.",
            "أنت تتعلمين الطبيعي لديك: القوام، الحساسية، وما يتغير مع الدورة. أغلب النساء لديهن قوام أكثر تكتلاً قبل الدورة — ذلك النمط طبيعي بالنسبة لهن.",
          ],
        },
        {
          h2: "أي التغييرات تستحق زيارة",
          paras: [
            "كتلة جديدة أو تختلف عن قوامك المعتاد؛ تجعد الجلد أو مظهر قشر البرتقال؛ إفرازات حلمة تلقائية أو مدمى؛ حلمة منحسرة لم تكن كذلك؛ ألم موضعي مستمر؛ كتلة جديدة في الإبط. أي منها — اِرَي الجراح، لا محرّك البحث.",
            "أغلبها يتبين حميداً: أكياس، أورام ليفية، تغير هرموني. الزيارة هي ما يحدد أيها — الفحص الذاتي لا يشخّص، بل يوجّه.",
          ],
        },
        {
          h2: "التصوير والصورة الأكبر",
          paras: [
            "بعد الفحص السريري، يُختار التصوير حسب عمرك وصورتك: الموجات أول أداة في الثدي الأصغر سناً، والماموغرافيا تُضاف مع السن، والخزعة فقط عندما يقول التصوير إنها تستحق. خطوة بخطوة — لا قفزة إلى أسوأ حالة.",
            "الكشف المبكر هو ثيمة خدمة الثدي كلها هنا: أغلب سرطانات الثدي المكتشفة مبكراً قابلة للعلاج، والعلاج أوسع عند الاكتشاف المبكر. هذا هو الحجة كلها لعشر دقائق شهرياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل أحتاج الفحص الذاتي فعلاً وإن لم يكن لدي تاريخ عائلي؟",
          a: "نعم — أغلب مرضى سرطان الثدي ليس لديهم تاريخ عائلي. معرفة الطبيعي عندك مفيدة للجميع؛ ليس خوفاً، بل ألفة.",
        },
        {
          q: "ظهرت كتلة وتؤلم — هل هذا سرطان؟",
          a: "الكتل المؤلمة عادةً أكياس أو تغير هرموني، والسرطان غالباً بلا ألم — لكن لا قاعدة وحدها آمنة. التغييرات الجديدة أو المتغيرة تستحق فحصاً سريرياً وتصويراً عند الإشارة.",
        },
        {
          q: "متى يبدأ التصوير؟",
          a: "جداول الفحص تختلف بالعمر والخطر؛ برامج كثيرة تبدأ حوالي الأربعين. جراحك يحدد الجدول المناسب لعمرك وثدييك وتاريخك العائلي عند الزيارة.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "معرفة الطبيعي عندك هي الاستراتيجية كلها",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "پشکنینی خۆیی مەمک و دۆزینەوەی زوو: ئەوەی دەبەیت بیبینیت",
      metaDescription:
        "زۆربەی گرێی مەمک سەلامەتییەن — و دۆزینەوەی گۆڕان لە کاتی زوودا ئەوەیە کە هەڵبژاردەکان فراوان دەهێڵێتەوە. چۆن خۆت پشکنین بکەیت، کام گۆڕانەکان گرنگن، و کەی وێنەبرداری بکرێت. لە بەشی مەمکی د. هەرمان لە هەولێر.",
      title: "پشکنینی خۆیی مەمک — دە خولەک کە هەڵبژاردەکانت فراوان دەهێڵێتەوە",
      dek: "ئامانجی پشکنینکردن نە دۆزینەوەی شێرپەنجەیە. ئەوەیە کە ئاسایی خۆت بزانیت — بۆ ئەوەی گۆڕان کەبکەوێتە دەرەوە.",
      sections: [
        {
          h2: "چۆن خۆت پشکنین بکەیت",
          paras: [
            "جارێک لە مانگدا، چەند رۆژێک دوای کۆتایی مانگانەکەت — یان رۆژێکی دیاریکراو ئەگەر مانگانەت نییە. لە ئاوێنەدا سەیر بکە: قورچبوونی پۆست، کەوتنەوەی سەری مەمک، ناهاوسەنگی نوێ. پاشان بە پەنجە هاوسەنگ هەموو مەمک و بەرەکەچک بە چوارپەڕەی بچووک بگەڕێ.",
            "ئەوەی فێر دەبیت ئاسایی خۆتە: بافتا، حەساسی، ئەوەی لەگەڵ ماوەکەت دەگۆڕێت. زۆربەی ژنان پێش مانگانە بافتایان زیاتر گرێییە — ئەو شێوازەیە بۆیان ئاسایییە.",
          ],
        },
        {
          h2: "کام گۆڕانەکان شایانی سەردانن",
          paras: [
            "گرێیەکی نوێ یان گرێیەک کە لە بافتای ئاساییت جیاوازە؛ قورچبوونی پۆست یان دیمەنی پرتەقاڵ؛ دەرچوونی پێکەنک کە بەخۆی دەردەکەوێت یان خوێنی لەگەڵە؛ سەری مەمکێکی کەوتەوە کە پێشتر نەبووە؛ ئاگرێکی ناوچەیی بەردەوام؛ گرێیەکی نوێ لە بەرەکەچکدا. هەریەکەمان — بڕۆ نزیکی نەشتەرگەر، نەک لە گەڕانی ئێنتەرنێت.",
            "زۆربەیان لە کۆتاییدا سەلامەتییەن: کیس، فایبرۆئادینۆما، گۆڕانی هۆرمۆن. سەردانەکە ئەوەیە کە دیاری دەکات کامییە — پشکنینی خۆیی دیاریکەر ناکات، ئاراستە دەکات.",
          ],
        },
        {
          h2: "وێنەبرداری و وێنەی گەورەتر",
          paras: [
            "دوای پشکنینی پزیشکی، وێنەبرداری بەپێی تەمەن و وێنەکەت هەڵدەبژێنرێت: سۆنار یەکەم ئامرازە بۆ مەمکی گەنجتر، مامۆگرام (وێنەبرداری مەمک) لەگەڵ تەمەن زیاد دەکرێت، و بایۆپسی تەنها کاتێک دەگیرێت کە وێنەکە بڵێت شایانی گرتنە. هەنگاو بە هەنگاو — نەک بازدان بۆ ترسناکترین دۆخ.",
            "دۆزینەوەی زوو بابەتی تەواوی خزمەتگوزاری مەمکە لێرەدا: زۆربەی شێرپەنجەی مەمکی زوو دۆزراوە چارەسەریان هەیە، و چارەسەر فراوانترە کاتێک زوو دەبینرێت. ئەوە تەواوی دلیلی ئەو دە خولەکانەیە لە مانگێکدا.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا بەڕاستی پێویستم بە پشکنینی خۆییە تەنانەت ئەگەر مێژووی خێزانم نەبێت؟",
          a: "بەڵێ — زۆربەی نەخۆشانی شێرپەنجەی مەمک مێژووی خێزانیان نییە. ناسینەوەی ئاسایی خۆت بۆ هەموو کەس سوودمندە؛ نییە بۆ ترس، بۆ ئاسایییە.",
        },
        {
          q: "گرێیەک دیار بوو و ئاگری دەکات — ئایا شێرپەنجەیە؟",
          a: "گرێی ئاگردار زۆرجار کیس یان گۆڕانی هۆرمۆنە، و شێرپەنجە زۆرجار بێ ئاگرە — بەڵام هیچ یاسایەکی تەنها پارێزراو نییە. دۆزینەوەی نوێ یان گۆڕاو شایانی پشکنینی پزیشکی و، کاتێک ئاماژە بێت، وێنەبردارین.",
        },
        {
          q: "کەی وێنەبرداری دەستپێدەکات؟",
          a: "بەرنامەکانی پشکنین لەگەڵ تەمەن و مەترسی دەگۆڕێت؛ زۆربەکان لە دەوروبەری چل ساڵییەوە دەستپێدەکەن. نەشتەرگەرەکەت بەرنامەی گونجاو بۆ تەمەن و مەمکەکانت و مێژووی خێزانەکەت لە سەردانەکەدا دیار دەکات.",
        },
      ],
      guideLinks: ["breast"],
      ctaTitle: "ناسینەوەی ئاسایی خۆت تەواوی پلانەکەیە",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  // ── C18 · calcium after thyroid surgery ──
  {
    slug: "calcium-after-thyroid-surgery",
    publishedOn: "2026-12-15",
    service: "thyroid",
    en: {
      metaTitle: "Low Calcium After Thyroid Surgery: Why It Happens and What to Do",
      metaDescription:
        "Calcium dips after total thyroidectomy are common and usually temporary. Why the parathyroid glands get stunned, the symptoms to watch, and how it is managed — from Dr. Harman's thyroid practice in Erbil.",
      title: "Calcium after thyroid surgery — the part of recovery worth understanding",
      dek: "The parathyroid glands sit on the thyroid like four small regulators. After surgery they can go quiet — and knowing the signs keeps you safe.",
      sections: [
        {
          h2: "Why calcium drops",
          paras: [
            "The parathyroid glands — behind the thyroid, the body's calcium regulators — are tiny and share their blood supply with the thyroid. During total thyroidectomy they can be bruised or stunned, and calcium falls — the most common metabolic issue after this operation.",
            "This is exactly the question our team studied in published research (DOI 10.67440/ahj.vi.3786): who is at risk after total thyroidectomy, and how to catch it early. Prevention starts with technique — identifying and preserving the glands — and continues with monitoring.",
          ],
        },
        {
          h2: "The signs to know",
          paras: [
            "Tingling around the mouth, in the fingertips or toes is the earliest sign. Muscle cramps, tiredness, and a heavy feeling in the limbs follow. Severe low calcium — tightness, trouble breathing, or painful cramping — is an emergency: go to the nearest emergency department.",
            "Most dips happen in the first days after surgery, which is why calcium is checked and supplemented before you go home. You leave with a plan, not a guess.",
          ],
        },
        {
          h2: "Management and outlook",
          paras: [
            "Treatment is calcium and vitamin D supplements, adjusted to your blood tests. Most cases recover as the glands wake up over weeks — the temporary form is far commoner than the permanent one. Some patients need longer-term supplementation; the dose is set by your surgeon and reviewed at follow-up.",
            "Bringing your old blood-test results and medicine list to the visit makes the whole conversation sharper — and the follow-up schedule keeps the story honest.",
          ],
        },
      ],
      faqs: [
        {
          q: "Will I definitely get low calcium after thyroid surgery?",
          a: "No — many patients never notice anything. It is the commonest metabolic issue after total thyroidectomy, not a certainty: monitoring exists precisely so it is caught and corrected early.",
        },
        {
          q: "How do I recognise dangerous low calcium?",
          a: "Mild tingling is the usual first sign and is managed with supplements. Tightness around the chest, trouble breathing, or severe painful cramping means emergency care now — do not wait for the clinic.",
        },
        {
          q: "Is the supplementation forever?",
          a: "Usually not — most patients taper off as the parathyroid glands recover. A minority needs longer-term calcium and vitamin D; your surgeon decides the taper based on your blood tests, not on a fixed calendar.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "Calcium questions settle at the follow-up visit",
      ctaBody:
        "The clinic sees patients Saturday to Wednesday, 16:00–19:30 (Iraq time), at CMC Private Hospital, Koya Street, Erbil. Bring your medication list and any reports.",
      disclaimer:
        "This article is educational and does not replace a personal consultation or establish a diagnosis. Individual decisions are made at assessment. In an emergency, go to the nearest emergency department.",
    },
    ar: {
      metaTitle: "نقص الكالسيوم بعد جراحة الدرقية: لماذا يحدث وماذا نفعل",
      metaDescription:
        "انخفاض الكالسيوم بعد استئصال الغدة الدرقية الكامل شائع وعادةً مؤقت. لماذا تتأثر الجارات، الأعراض التي تراقبها، وكيف يُعالج — من عيادة د. هرمان للدرقية في أربيل.",
      title: "الكالسيوم بعد جراحة الدرقية — جزء من التعافي يستحق الفهم",
      dek: "الجارات الدرقية تجلس على الدرقية كأربعة منظمين صغار. بعد الجراحة قد تهدأ — ومعرفة العلامات تبقيك آمناً.",
      sections: [
        {
          h2: "لماذا ينخفض الكالسيوم",
          paras: [
            "الجارات الدرقية — خلف الغدة الدرقية، منظمو الكالسيوم في الجسم — صغيرة جداً وتشارك إمدادها الدموي مع الدرقية. أثناء الاستئصال الكامل قد تُهتز أو تتعرض لصدمة، فينخفض الكالسيوم — الشائعة الأيضية الأبرز بعد هذه العملية.",
            "هذا بالضبط سؤال درسه فريقنا في بحث منشور (DOI 10.67440/ahj.vi.3786): من المعرض للخطر بعد الاستئصال الكامل، وكيف نكتشفه مبكراً. الوقاية تبدأ بالتقنية — تحديد الجارات وحمايتها — وتستمر بالمراقبة.",
          ],
        },
        {
          h2: "العلامات التي تعرفها",
          paras: [
            "الوخز حول الفطرة، في أطراف الأصابع أو الأصابع هو أول علامة. تشنجات العضلات، التعب، وثقل الأطراف تلي ذلك. النقص الشديد — ضيق، ضيق تنفس، أو تشنجات مؤلمة — طارئ: توجّه إلى أقرب قسم طوارئ.",
            "أغلب الانخفاضات تحدث في الأيام الأولى بعد الجراحة، ولهذا يُفحص الكالسيوم ويُكمل قبل الخروج. تغادر بخطة، لا بتخمين.",
          ],
        },
        {
          h2: "العلاج والنظرة المستقبلية",
          paras: [
            "العلاج مكملات الكالسيوم وفيتامين د، تُضبط حسب تحاليلك. أغلب الحالات تتعافى مع استيقاظ الجارات خلال أسابيع — الشكل المؤقت أشيع بكثير من الدائم. بعض المرضى يحتاجون مكملات أطول؛ الجرعة يحددها جراحك وتُراجع عند المتابعة.",
            "إحضار نتائج تحاليلك القديمة وقائمة أدويك يجعل الحوار أوضح — وجدول المتابعة يبقي القصة صادقة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل سأحصل بالتأكيد على نقص كالسيوم بعد جراحة الدرقية؟",
          a: "لا — كثير من المرضى لا يشعرون بشيء. إنه الشائعة الأيضية الأبرز بعد الاستئصال الكامل، ليس يقيناً: المراقبة موجودة لهذا بالضبط لالتقاطه وتصحيحه مبكراً.",
        },
        {
          q: "كيف أميّز النقص الخطير؟",
          a: "الوخز الخفيف أول علامة معتادة ويُعالج بالمكملات. ضيق حول الصدر، ضيق تنفس، أو تشنجات مؤلمة شديدة تعني طوارئ الآن — لا تنتظر العيادة.",
        },
        {
          q: "هل المكملات مدى الحياة؟",
          a: "عادةً لا — أغلب المرضى يخفّون الجرعة مع تعافي الجارات. أقلية تحتاج كالسيوم وفيتامين د أطول؛ جراحك يقرر التخفيض حسب تحاليلك، لا بروتوكول ثابت.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "أسئلة الكالسيوم تُحل في زيارة المتابعة",
      ctaBody:
        "العيادة تستقبل المرضى السبت إلى الأربعاء، 16:00–19:30 بتوقيت العراق، في مستشفى CMC الخاص، شارع كويه، أربيل. أحضر قائمة أدويك وأي تقارير.",
      disclaimer:
        "هذا المقال تعليمي ولا يحل محل استشارة شخصية ولا يُنشئ تشخيصاً. تُتخذ القرارات الفردية عند التقييم. في حال الطوارئ، توجّه إلى أقرب قسم طوارئ.",
    },
    ku: {
      metaTitle: "کەمبوونی کالسیۆم دوای نەشتەرگەری رژێنی دەرەقی — بۆچی روودەدات و چی بکەیت",
      metaDescription:
        "کەمبوونی کالسیۆم دوای هەڵگرتنی تەواوی رژێنی دەرەقی ئاسایییە و زۆرجار کاتییە. بۆچی رژێنەکانی رێکخەری کالسیۆم دەشارێنەوە، نیشانەکانی چاودێری، و چۆن دەستپێدەکرێت — لە بەشی رژێنی دەرەقی د. هەرمان لە هەولێر.",
      title: "کالسیۆم دوای نەشتەرگەری رژێنی دەرەقی — ئەو بەشەی چاکبوونەوە کە شایانی تێگەیشتنە",
      dek: "رژێنەکانی تەنیشت رژێنی دەرەقی لەسەر رژێنی دەرەقی دانراون وەک چوار رێکخەری بچووک. دوای نەشتەرگەری دەتوانن بەجێ بکەونەوە — و ناسینەوەی نیشانەکان پاراستت دەکات.",
      sections: [
        {
          h2: "بۆچی کالسیۆم دادەبەزێت",
          paras: [
            "رژێنەکانی تەنیشت رژێنی دەرەقی — یان بە ناوی تر رژێنەکانی رێکخەری کالسیۆم — زۆر بچووکن و خوێنیان لەگەڵ رژێنی دەرەقیدا هاوبەشە. لە کاتی هەڵگرتنی تەواوی رژێنی دەرەقیدا دەتوانرێت بەرکەوتن بکەن یان بەجێ بکەونەوە، و کالسیۆم دادەبەزێت — گرنگترین کێشەی میتابۆلیک دوای ئەم نەشتەرگەرییەیە.",
            "ئەمە راستەوخۆ ئەو پرسیارەیە کە تیمەکەمان لە لێکۆڵینەوەیەکی بڵاوکراوەتەوەدا لێکۆڵیوەتەوە (DOI 10.67440/ahj.vi.3786): کەیان مەترسیان زیاترە دوای هەڵگرتنی تەواوی، و چۆن زوو دیاری بکرێت. پاراستن لە تەکنیکەوە دەستپێدەکات — دیارکردن و پاراستنی رژێنەکان — و بە چاودێری بەردەوام دەبێت.",
          ],
        },
        {
          h2: "ئەو نیشانانەی دەبێت بیانناسیت",
          paras: [
            "سوزسوز لە دەوروبەری دەم، لە پەنجە و پا یەکەم نیشانەیە. پچڕانی ماسولکە، ماندووبون، و کاری سەنگین لە دەست و پا دوای دێن. کەمبوونی توندی کالسیۆم — تەنگی، تەنگە نەفەسی، یان پچڕانی ئاگردار — فریاکەوتنییە: ئێستا بڕۆ بۆ نزیکترین بەشی فریاکەوتنی.",
            "زۆربەی کەمبوونەکان لە یەکەم رۆژەکانی دوای نەشتەرگەریدا روودەدەن، و بۆیە کالسیۆم پێش دەرچوون پشکنین و تەواو دەکرێت. بە پلانێک دەردەچیت، نەک بە گومانێک.",
          ],
        },
        {
          h2: "چارەسەر و ئایندە",
          paras: [
            "چارەسەرەکە تەواوکەرەوەی کالسیۆم و ڤیتامین D ـە، بەپێی تاقیکردنەوەکانی خوێنەکەت رێکدەخرێت. زۆربەی دۆخەکان چاک دەبنەوە کاتێک رژێنەکان لە ماوەی چەند هەفتەیەکدا هەڵسەنگێن — جۆری کاتیی زۆرتر لە جۆری بەردەوامە. هەندێک نەخۆش پێویستیان بە تەواوکەرەوەی درێژترە؛ دەزەکە نەشتەرگەرەکەت دیاری دەکات و لە شوێنکەوتندا دووبارە سەیر دەکرێت.",
            "هێنانی ئەنجامە کۆنەکانی خوێن و لیستی دەرمانەکانت بۆ سەردانەکە تەواو قسەکە روونتر دەکات — و بەرنامەی شوێنکەوتن چیرۆکەکە راستەقینە دەهێڵێتەوە.",
          ],
        },
      ],
      faqs: [
        {
          q: "ئایا بە دڵنیایی کالسیۆمەکەم کەم دەبێت دوای نەشتەرگەری رژێنی دەرەقی؟",
          a: "نەخێر — زۆربەی نەخۆشان هیچ هەستیان ناکات. ئەمە گرنگترین کێشەی میتابۆلیکە دوای هەڵگرتنی تەواوی، نەک دڵنیاییەک: چاودێری بۆ ئەوەیە کە زوو بگیرێتەوە و راست بکرێتەوە.",
        },
        {
          q: "چۆن کەمبوونی توند بناسمەوە؟",
          a: "سوزسوزی هێنەش یەکەم نیشانەی ئاسایییە و بە تەواوکەرەوە دەستپێدەکرێت. تەنگی لە دەوروبەری سنگ، تەنگە نەفەسی، یان پچڕانی توند و ئاگردار واتای فریاکەوتنی ئێستایە — چاوەڕێی کلینیک مەکە.",
        },
        {
          q: "ئایا تەواوکەرەوەکان بۆ هەمیشەن؟",
          a: "زۆرجار نەخێر — زۆربەی نەخۆشان لەگەڵ چاکبوونەوەی رژێنەکان دەزەکە کەم دەکەنەوە. کەمێک پێویستیان بە کالسیۆم و ڤیتامین D ـی درێژترە؛ نەشتەرگەرەکەت کەمکردنەوەکە بەپێی تاقیکردنەوەکانت دیار دەکات، نەک بە رۆژنامەیەکی جێگیر.",
        },
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "پرسیارەکانی کالسیۆم لە سەردانی شوێنکەوتندا چارەسەر دەکرێن",
      ctaBody:
        "کلینیک شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە بە کاتی عێراق، لە نەخۆشخانەی تایبەتی CMC رێگای کۆیە، هەولێر نەخۆش وەردەگرێت. لیستی دەرمانەکانت و هەر راپۆرتێک بهێنە.",
      disclaimer:
        "ئەم وتارە رێنمایییە و جێگای چاوپێکەوتنی کەسی ناکات و دیاریکەر ناساز ناکات. بڕیاری کەسی لە کاتی هەڵسەنگاندندا دەکرێت. لە دۆخی داروخانەییەوە، بڕۆ بۆ نزیکترین بەشی داروخانە.",
    },
  },
  {
    slug: "post-gallbladder-surgery-problems",
    service: "gallbladder",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Problems After Gallbladder Removal — What Is Normal | Dr. Harman Nanekeli",
      metaDescription: "Loose stools, fatty-food intolerance, and pain after gallbladder removal: what settles, what helps, and when to call your surgeon. Dr. Harman Nanekeli, Erbil.",
      title: "After Gallbladder Removal: What Is Normal, What Needs a Call",
      dek: "The gallbladder is storage, not a factory. The body adapts — here is the usual timeline and the few signs that mean something else.",
      sections: [
        { h2: "The first weeks", paras: ["Loose stools after fatty meals are the classic complaint: bile now drips continuously instead of being released in pulses, and the gut takes a few weeks to adjust. Small meals, less fat at first, and a gradual return — most people eat normally within a month or two. Persistent pain, fever, yellowing, or vomiting are not adaptation: they need a call."] },
        { h2: "What helps", paras: ["Smaller portions spread through the day, fat spread rather than one heavy meal, and adding fiber if stools stay loose. If diarrhea persists beyond a few weeks, review — there are simple treatments, and other causes should be excluded. You can live fully without a gallbladder: digestion is not compromised, only re-timed."] },
        { h2: "When something else is going on", paras: ["Fever with pain, yellow skin or eyes, vomiting that will not stop, or pain that mirrors your old gallbladder attacks deserve same-day review — retained stones and bile-duct problems are uncommon but treatable when caught. Bring your discharge note and any reports to the appointment."] }
      ],
      faqs: [
        { q: "Is diarrhea normal after gallbladder removal?", a: "Loose stools after fatty meals are common in the first weeks and settle as the gut adapts. If it persists beyond a few weeks or wakes you at night, review — treatment is simple and other causes should be excluded." },
        { q: "When can I eat normally again?", a: "Most people return to a normal diet gradually over a month or two: small meals first, fat added slowly. Few stay restricted long-term." },
        { q: "Which symptoms are emergencies?", a: "Fever with pain, yellow skin or eyes, uncontrollable vomiting, or severe abdominal pain mean same-day review — do not wait for the next clinic." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "Unsettled after your surgery?",
      ctaBody: "Most of it is adaptation — and the rest is quick to check. One visit usually separates the two. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "مشاكل بعد إزالة المرارة — ما هو الطبيعي | د. هرمان نانەکەلی",
      metaDescription: "الإسهال وعدم تحمل الدهون والألم بعد إزالة المرارة: ما يستقر وما يساعد ومتى تتصل بجراحك. د. هرمان نانەکەلی، أربيل.",
      title: "بعد إزالة المرارة: ما هو الطبيعي وما يحتاج اتصالاً",
      dek: "المرارة مخزن وليست مصنعاً. يتكيف الجسم — وهذه الجدول الزمني المعتاد والإشارات القليلة التي تعني شيئاً آخر.",
      sections: [
        { h2: "الأسابيع الأولى", paras: ["البراز السائب بعد الوجبات الدهنية هو الشكوى الكلاسيكية: الصفراء تصل الآن بتدفق مستمر بدل أن تُطلق على دفعات، والأمعاء تحتاج بضعة أسابيع للتكيف. وجبات صغيرة، دهون أقل في البداية، وعودة تدريجية — أغلب الناس يأكلون بشكل طبيعي خلال شهر أو شهرين. الألم المستمر أو الحمى أو الاصفرار أو التقيؤ ليست تكيفاً: تحتاج اتصالاً."] },
        { h2: "ما يساعد", paras: ["حصص أصغر موزعة على اليوم، الدهون موزعة بدل وجبة ثقيلة واحدة، وإضافة الألياف إذا بقي البراز سائباً. إذا استمر الإسهال أكثر من أسابيع قليلة فراجع — هناك علاجات بسيطة، ويجب استبعاد أسباب أخرى. يمكنك العيش كاملاً بدون مرارة: الهضم ليس معطوباً، فقط إعادة توقيت."] },
        { h2: "متى يكون للأمر سبب آخر", paras: ["الحمى مع ألم، أو اصفرار الجلد أو العينين، أو تقيؤ لا يتوقف، أو ألم يشبه نوبات المرارة القديمة تستحق مراجعة في اليوم نفسه — الحصوات المتروكة ومشكلات القنوات الصفراء نادرة لكنها قابلة للعلاج عند اكتشافها مبكراً. أحضر ورقة الخروج وأي تقارير."] }
      ],
      faqs: [
        { q: "هل الإسهال طبيعي بعد إزالة المرارة؟", a: "البراز السائب بعد الوجبات الدهنية شائع في الأسابيع الأولى ويزول مع تكيف الأمعاء. إذا استمر أكثر من أسابيع قليلة أو أيظاك ليلاً فراجع — العلاج بسيط ويجب استبعاد أسباب أخرى." },
        { q: "متى أعود للأكل الطبيعي؟", a: "معظم الناس يعودون تدريجياً خلال شهر أو شهرين: وجبات صغيرة أولاً، والدهون تُضاف ببطء. القليل يبقون مقيدين على المدى الطويل." },
        { q: "ما الأعراض الطارئة؟", a: "الحمى مع ألم، أو اصفرار الجلد أو العينين، أو تقيؤ لا يُسيطر عليه، أو ألم شديد في البطن تعني مراجعة في اليوم نفسه." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "حالتك ما زالت مضطربة بعد الجراحة؟",
      ctaBody: "أغلب الأمر تكيف — والبقية سريعة الفحص. زيارة واحدة تفصل بينهما عادةً. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "کێشەکان دوای دەرخستنی تورەگەی زەرداو — چی ئاسایییە | د. هەرمان نانەکەلی",
      metaDescription: "پیسایی نەرم، نەگونجان بە خواردنی چەور، و ژان دوای دەرخستنی تورەگەی زەرداو: چی دەستڕاکەوێت، چی یارمەتی دەدات، و کەی پەیوەندی بکەیت بە نەشتەرگەرەکەت. د. هەرمان نانەکەلی، هەولێر.",
      title: "دوای دەرخستنی تورەگەی زەرداو: چی ئاسایییە و کەی پەیوەندی بکەیت",
      dek: "تورەگەی زەرداو کۆگایە، نە کارگەیەکی دروستکردن. لەش دەگۆڕێتەوە — ئەمە ئاساییترین بەرامبەرەکان و ئەو نیشانانەی کە واتای تریان تێدایە.",
      sections: [
        { h2: "هەفتە یەکەمەکان", paras: ["پیسایی نەرم دوای خواردنی چەور گرنگترین شکایەتە: زەرداب ئێستا بەردەوام دەبارێتەوە لەوەی بە دەستە کاتەکان بێت، و لەدونی دەچێت چەند هەفتەیەک چاوەڕێ بکات. خواردنی بچووک، چەوری کەمتر لە سەرەتا، و گەڕانەوەی بە هێواشی — زۆربەی خەڵک لە ماوەی مانگێک یان دووەکدا بە شێوەی ئاسایی دەخۆن. ژانی بەردەوام، تا، زەردەبوون، یان رشانەوە گۆڕین نین: پەیوەندی پێویستە."] },
        { h2: "چی یارمەتی دەدات", paras: ["دانە بچووکەکان بە درێژی رۆژدا، چەوری بەشکراو لە جیاتی یەک خواردنی قورس، و زیادکردنی ریشا ئەگەر پیسایی نەرم ماوە. ئەگەر شیشاندن زیاتر لە چەند هەفتەیەک بەردەوام بوو، سەردان بکە — چارەسەری ئاسایی هەیە، و هۆکاری تر دەبێت لابکرێنەوە. دەتوانیت بە تەواوی ژیان بەجێ بەریت بەبێ تورەگەی زەرداو: هەزمکردن نەتێکچووە، تەنها لە کاتدا گۆڕدراوە."] },
        { h2: "کەی شتێکی تر هەیە", paras: ["تا لەگەڵ ژان، زەردەبوونی پەست یان چاو، رشانەوەی وەستانە، یان ژانێکی وەک هێرشە کۆنەکانی تورەگەی زەرداو شایستەی سەردانی هەمان رۆژن — بەردە مایەوە و کێشەکانی رێگای زەرداب کەمن، بەڵام چارەسەر دەکەن کە زوو بگیرێتەوە. ئەکرێ ئەنجامی دەرچوون و هەر راپۆرتێک بهێنیت."] }
      ],
      faqs: [
        { q: "ئایا شیشاندن ئاسایییە دوای دەرخستنی تورەگەی زەرداو؟", a: "پیسایی نەرم دوای خواردنی چەور لە هەفتە یەکەمەکاندا باوە و لەگەڵ گۆڕینەوەی لەدونی دەستڕادەکەوێت. ئەگەر زیاتر لە چەند هەفتەیەک بەردەوام بوو یان شەوانت هێنایەوە، سەردان بکە — چارەسەری ئاسایی هەیە." },
        { q: "کەی دەتوانم بگەڕێمەوە بۆ خواردنی ئاسایی؟", a: "زۆربەی خەڵک لە ماوەی مانگێک یان دووەکدا بە هێواشی دەگەڕێنەوە: خواردنی بچووک یەکەم، و چەوری بە هێواشی زیاد دەکرێت. کەمێک ماوەی درێژ دەمێننەوە." },
        { q: "کوو نیشانەی داروخانەن؟", a: "تا لەگەڵ ژان، زەردەبوونی پەست یان چاو، رشانەوەی وەستانە، یان ژانی توند لە سکدا واتای سەردانی هەمان رۆژن — چاوەڕێی کلینیکی داهاتوو مەکە." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "دوای نەشتەرگەرییەکەت هێشتا رێک نییە؟",
      ctaBody: "زۆربەی گۆڕینە — و ماوەکە خێرا دەپچڕێتەوە. سەردانێکیەک زۆرجار جیاکردەوەیان دەکاتەوە. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "ventral-incisional-hernia",
    service: "hernia",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Ventral & Incisional Hernia — Bulge After Surgery | Dr. Harman Nanekeli",
      metaDescription: "A bulge at or near an old surgical scar: why incisional hernias happen, how they are repaired with mesh, and how recurrence is prevented. Dr. Harman Nanekeli, Erbil.",
      title: "When a Surgical Scar Bulges: Incisional Hernia Explained",
      dek: "Any abdominal operation leaves a weak point. When that point gives way, the contents push through — and modern repair is designed to make it stay fixed.",
      sections: [
        { h2: "Why scars give way", paras: ["An incision heals with scar tissue, which is never as strong as the original wall. Cough, constipation, heavy lifting, weight gain, wound infection, or poor nutrition at the time of surgery all push on that weak point. The bulge may appear months or years after the original operation — it grows with standing and coughing and flattens when you lie down."] },
        { h2: "The repair", paras: ["Incisional hernias are repaired with mesh — the onlay or inlay placement is tailored to the defect and the tissue quality. Where the defect is wide or the wall thin, component separation may be needed to close it without tension. Laparoscopic and open approaches both have a place; the choice is made from your scan, your previous operations, and your general condition. Mesh repair keeps the best long-term rates of staying fixed — open and keyhole."] },
        { h2: "Preventing it coming back", paras: ["Recurrence prevention is a partnership: weight management, treating cough and constipation before and after surgery, protein and nutrition repletion, no smoking, and staged return to lifting. If you have an existing wound complication or an enterostomy site that is bulging, early review gives more repair options than waiting."] }
      ],
      faqs: [
        { q: "Does every scar hernia need surgery?", a: "No — small, symptom-free bulges can be watched with advice on lifting, cough, and weight. Pain, growth, or obstruction-risk signs tip the balance toward repair." },
        { q: "Will the mesh fix it for good?", a: "Mesh repair gives the best long-term rates of staying fixed, with the technique tailored to the defect. Recurrence prevention — weight, cough, constipation, nutrition — is the other half." },
        { q: "Is it an emergency if the bulge becomes hard and painful?", a: "Yes — a bulge that becomes hard, painful, or does not flatten when you lie down, especially with vomiting or constipation, needs same-day assessment." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "A bulge at an old scar?",
      ctaBody: "Assessment is quick — ultrasound and an examination usually settle the question. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "الفتق البطني والتجغيبي — انتفاخ عند ندبة قديمة | د. هرمان نانەکەلی",
      metaDescription: "انتفاخ عند ندبة جراحية قديمة أو قربها: لماذا يحدث الفتق التجغيبي، وكيف يُرمَّم بالشِبكة، وكيف يُمنع الانتكاس. د. هرمان نانەکەلی، أربيل.",
      title: "عندما تنتفخ ندبة جراحية: الفتق التجغيبي مشروحاً",
      dek: "كل عملية في البطن تترك نقطة ضعف. عندما تتخلى هذه النقطة، يبرز المحتوى — والإصلاح الحديث مصمم ليثبت.",
      sections: [
        { h2: "لماذا تتخلى الندبات", paras: ["الندبة تلتئم بنسيج ندبي أبداً ليس بقوة الجدار الأصلي. الكحة والإمساك والرفع الثقيل وزيادة الوزن وعوى الجرح أو سوء التغذية وقت الجراحة كلها تدفع نحو تلك النقطة الضعيفة. قد يظهر الانتفاخ بعد شهور أو سنوات من العملية الأصلية — يكبر مع الوقوف والكحة ويتسطح عند الاستلقاء."] },
        { h2: "الإصلاح", paras: ["الفتق التجغيبي يُرمَّم بالشِبكة — وتُختار الطريقة بحسب العيب وجودة الأنسجة. عندما يكون العيب عريضاً أو الجدار رقيقاً قد يلزم فصل مكوّنات لإغلاقه دون شد. المفتاح والجراحة المفتوحة كلاهما له مكانه؛ والاختيار يُتخذ من صورتك وعملياتك السابقة وحالتك العامة. إصلاح الشِبكة يمنح أفضل نتائج بقاء على المدى الطويل — مفتوحاً وبالمناظير."] },
        { h2: "منع الانتكاس", paras: ["منع الانتكاس شراكة: ضبط الوزن، ومعالجة الكحة والإمساك قبل وبعد الجراحة، وتعويض البروتين والتغذية، وعدم التدخين، والعودة التدريجية للرفع. إذا كان لديك عوى جرح أو فتق عند فغرة قولون مبكرة، فالمراجعة المبكرة تفتح خيارات إصلاح أكثر من الانتظار."] }
      ],
      faqs: [
        { q: "هل كل فتق عند ندبة يحتاج جراحة؟", a: "لا — الانتفاخات الصغيرة بلا أعراض يمكن مراقبتها مع إرشاد عن الرفع والكحة والوزن. الألم أو النمو أو علامات خطر الانسداد ترجّح الإصلاح." },
        { q: "هل الشِبكة تصلحه للأبد؟", a: "إصلاح الشِبكة يمنح أفضل نتائج البقاء على المدى الطويل، بتقنية ملائمة للعيب. ومنع الانتكاس — الوزن والكحة والإمساك والتغذية — هو النصف الآخر." },
        { q: "هل انتفاخ صلب ومؤلم حالة طارئة؟", a: "نعم — انتفاخ يصبح صلباً أو مؤلماً أو لا يتسطح عند الاستلقاء، خاصة مع التقيؤ أو الإمساك، يحتاج تقييماً في اليوم نفسه." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "انتفاخ عند ندبة قديمة؟",
      ctaBody: "التقييم سريع — الموجات فوق الصوتية والفحص يفصلان السؤال عادةً. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "فتقی دیوارەی سک و فتقی برینی نەشتەرگەری — قوڕبوونەوە لەسەر جێگای کۆن | د. هەرمان نانەکەلی",
      metaDescription: "قوڕبوونەوە لەسەر جێگای نەشتەرگەرییەکی کۆن یان نزیکی: بۆچی فتقی برینی نەشتەرگەری روودەدات، چۆن بە شەبەکە (مێش) چاک دەکرێتەوە، و چۆن لە دووبارەبوونەوە دەپارێزرێت. د. هەرمان نانەکەلی، هەولێر.",
      title: "کاتێک برینی نەشتەرگەری قوڕ دەبێتەوە: فتقی برینی نەشتەرگەری",
      dek: "هەموو نەشتەرگەرییەکی سک شوێنێکی لاواز دەهێڵێتەوە. کاتێک ئەو شوێنە گەیشتن، ناوەڕۆک دەردەکەوێت — و چاککردنەوەی مۆدێرن بۆ ئەوەیە جێگیر بمێنێتەوە.",
      sections: [
        { h2: "بۆچی برینەکان دەشکنن", paras: ["برینی نەشتەرگەری بە بافتی برین چاک دەبێتەوە، کە هەرگیز وەک دیوارەی رەسەن نابێت. کۆکبوون، قەپەزبوون، هەڵگرتنی قورس، زیادبوونی کێش، هەوکردنی برین، یان خواردنی ناچاک لە کاتی نەشتەرگەریدا هەمووی دەفشارێن بۆ ئەو شوێنی لاوازە. قوڕبوونەوەکە دەتوانێت مانگ یان ساڵ دوای نەشتەرگەرییە رەسەنەکە دەربکەوێت — لەگەڵ وەستان و کۆکبووندا گەورە دەبێت و کاتێک دادەنیت پەتی دەبێتەوە."] },
        { h2: "چاککردنەوەکە", paras: ["فتقی برینی نەشتەرگەری بە شەبەکە (مێش) چاک دەکرێتەوە — شوێن و شێواز بەپێی کەمیلەکە و کوالیتی بافت دیاری دەکرێت. کاتێک کەمیلەکە فراوانە یان دیوارەکە باریکە، لەوانەیە پێویست بێت بەشەکان لەیەک جیا بکرێنەوە بۆ داخستنی بەبێ کێش. هەم لاپرۆسکۆپ و هەم بە شێوازی کرانەوە شوێنیان هەیە؛ هەڵبژاردن لە وێنەکەت، نەشتەرگەرییە کۆنەکانەوە، و دۆخی گشتیتەوە دەکرێت. چاککردنەوەی مێش باشترین ئاستی مایەوەی درێژمایی دەدات — هەم بە شێوازی کرانەوە و هەم بە کلیلچی."] },
        { h2: "پاراستن لە دووبارەبوونەوە", paras: ["پاراستن هاوکارییەکە: رێکخستنی کێش، چارەسەرکردنی کۆکبوون و قەپەزبوون پێش و دوای نەشتەرگەری، تەواوکردنەوەی پرۆتین و خواردن، نەکەشتن، و گەڕانەوەی بە هێواشی بۆ هەڵگرتن. ئەگەر کێشەیەکی برینت هەبوو یان شوێنێکی فتقی لەسەر جێگای کەلۆستۆمیت هەبوو، سەردانی بەرەوپێش ھەڵیژاردنی زیاتر لە چاوەڕێکردن پێشکەش دەکات."] }
      ],
      faqs: [
        { q: "ئایا هەموو فتقێکی برین پێویستی بە نەشتەرگەرییە؟", a: "نەخێر — قوڕبوونەوەی بچووکی بێ نیشانە دەکرێت سەیر بکرێن لەگەڵ رێنمایی دەربارەی هەڵگرتن و کۆکبوون و کێش. ژان، گەورەبوون، یان نیشانەکانی مەترسی داخستن ئاماژە بۆ چاککردنەوەن." },
        { q: "ئایا مێشەکە بۆ هەمیشە چاکی دەکاتەوە؟", a: "چاککردنەوەی مێش باشترین ئاستی مایەوەی درێژمایی دەدات، بە تەکنیکێکی گونجاو بۆ کەمیلەکە. پاراستنی دووبارەبوونەوە — کێش و کۆکبوون و قەپەزبوون و خواردن — نیوەیەکی ترە." },
        { q: "ئایا قوڕبوونەوەیەکی سەخت و ژاندار داروخانەیە؟", a: "بەڵێ — قوڕبوونەوەیەک کە سەخت دەبێت یان ژان دەدات یان کاتێک دادەنیت پەتی نابێتەوە، بەتایبەت لەگەڵ رشانەوە یان قەپەزبوون، پێویستی بە هەڵسەنگاندنی هەمان رۆژە." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "قوڕبوونەوەیەک لەسەر جێگایەکی کۆن؟",
      ctaBody: "هەڵسەنگاندن خێرا — سۆنار و پشکنینیەک زۆرجار وەڵامەکە دادەنێت. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "weight-regain-after-bariatric-surgery",
    service: "bariatric",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Weight Regain After Bariatric Surgery — It Is Part of the Program | Dr. Harman Nanekeli",
      metaDescription: "Weight regain months or years after bariatric surgery is common and manageable: causes, what turns it around, and when revision is considered. Dr. Harman Nanekeli, Erbil.",
      title: "Weight Regain After Bariatric Surgery: Treatable, Not Shameful",
      dek: "Regain is a checkpoint, not a failure. Most cases turn around with review of diet, protein, behaviour, and medication — and a minority are candidates for revision.",
      sections: [
        { h2: "Why it happens", paras: ["The body defends weight: hormones adapt, portion discipline relaxes, protein slips, liquid calories creep back, activity falls, and medications or life events play their part. Regain of some percentage years after surgery is common — the question is never blame, it is mechanism."] },
        { h2: "What turns it around", paras: ["Most turnarounds are medical, not surgical: dietitian review, protein-first structure, liquid calories cut, behaviour reset, a medication review (including diabetes and psychiatric drugs), thyroid check, and staged activity. Early review works better than waiting for the regain to compound."] },
        { h2: "When revision is on the table", paras: ["For some — with substantial regain, anatomical stretch of the pouch or anastomosis, or inadequate primary effect — revisional surgery is a legitimate and effective option after full assessment. It is considered case by case, with the risks of re-operation weighed openly. The first step in every case is the same: an honest, structured review, not self-blame."] }
      ],
      faqs: [
        { q: "Is weight regain normal after bariatric surgery?", a: "Some regain years after surgery is common. It is a checkpoint, not a failure — most cases turn around with structured review." },
        { q: "Do I automatically need revision surgery?", a: "No — most turnarounds are medical: dietitian review, protein structure, behaviour, medication review, and activity. Revision is reserved for selected cases after full assessment." },
        { q: "When should I come in?", a: "As soon as the trend is clear — early review works better than waiting for the regain to compound. Bring your recent weights and any medication changes." }
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "The trend is going the wrong way?",
      ctaBody: "One structured review usually explains it — and starts the turn. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "استرجاع الوزن بعد جراحة السمنة — إنه جزء من البرنامج | د. هرمان نانەکەلی",
      metaDescription: "استرجاع الوزن بعد شهور أو سنوات من جراحة السمنة شائع وقابل للإدارة: الأسباب وما يعكسه، ومتى يُفكر في المراجعة الجراحية. د. هرمان نانەکەلی، أربيل.",
      title: "استرجاع الوزن بعد جراحة السمنة: قابل للعلاج وليست عاراً",
      dek: "الاسترجاع نقطة تفتيش لا فشلاً. أغلب الحالات تتعكس بمراجعة الغذاء والبروتين والسلوك والدواء — وأقلية مرشحة للمراجعة الجراحية.",
      sections: [
        { h2: "لماذا يحدث", paras: ["الجسم يدافع عن الوزن: الهرمونات تتكيف، انضباط الحصص يرتخي، البروتين يختفي، السوائل السعرية تتسلل، النشاط ينخفط، والأدوية والأحداث الحياتية لها دورها. استرجاع نسبة ما بعد سنوات شائع — السؤال ليس لوماً بل آلية."] },
        { h2: "ما يعكس الأمر", paras: ["معظم التحسينات طبية لا جراحية: مراجعة أخصائي التغذية، هيكل بروتين أولاً، قطع السوائل السعرية، إعادة ضبط السلوك، مراجعة الأدوية (بما فيها أدوية السكري والنفسية)، فحص الغدة الدرقية، ونشاط متدرج. المراجعة المبكرة أفضل من انتظار تراكم الاسترجاع."] },
        { h2: "متى تُطرح المراجعة الجراحية", paras: ["لبعض الحالات — باسترجاع كبير، أو اتساع تشريحي في الجيب أو الوصلة، أو أثر أولي غير كافٍ — الجراحة المراجِعة خيار شرعي وفعّال بعد تقييم كامل. وتُناقش حالة بحالة، مع مناقشة مخاطر إعادة العملية بوضوح. الخطوة الأولى واحدة دائماً: مراجعة صادقة منظمة، لا لوم ذاتي."] }
      ],
      faqs: [
        { q: "هل استرجاع الوزن طبيعي بعد جراحة السمنة؟", a: "بعض الاسترجاع بعد سنوات شائع. إنه نقطة تفتيش لا فشلاً — أغلب الحالات تتعكس بمراجعة منظمة." },
        { q: "هل أحتاج تلقائياً جراحة مراجعة؟", a: "لا — معظم التحسينات طبية: مراجعة التغذية، هيكل البروتين، السلوك، مراجعة الأدوية، والنشاط. المراجعة الجراحية لحالات مختارة بعد تقييم كامل." },
        { q: "متى آتي؟", a: "بمجرد أن يتضح الاتجاه — المراجعة المبكرة أفضل من انتظار التراكم. أحضر أوزانك الأخيرة وأي تغييرات دوائية." }
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "الاتجاه في الاتجاه الخاطئ؟",
      ctaBody: "مراجعة منظمة واحدة تفسر الأمر عادةً — وتبدأ الانعكاس. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "گەڕانەوەی کێش دوای نەشتەرگەری کێشکەمی — بەشێکە لە بەرنامەکە | د. هەرمان نانەکەلی",
      metaDescription: "گەڕانەوەی کێش چەند مانگ یان ساڵ دوای نەشتەرگەری کێشکەمی باوە و دەکرێت رێک بخرێتەوە: هۆکارەکان، چی گۆڕیار دەکات، و کەی نەشتەرگەری راستکردنەوە بیر دەکرێتەوە. د. هەرمان نانەکەلی، هەولێر.",
      title: "گەڕانەوەی کێش دوای نەشتەرگەری کێشکەمی: چارەسەر دەکرێت، نەک شەرم",
      dek: "گەڕانەوەکە خاڵێکی پشکنینە، نەک شکست. زۆربەی دۆخەکان بە سەردانی خواردن و پرۆتین و رەفتار و دەرمان گۆڕیار دەکەن — و کەمێک بەشداری نەشتەرگەری راستکردنەوە دەکەن.",
      sections: [
        { h2: "بۆچی روودەدات", paras: ["لەش بەرامبەری کێش دەپارێزێت: هۆرمۆنەکان دەگۆڕن، رێکخستنی دانە کەم دەبێت، پرۆتین دەپچڕێت، خواردنەوەی سوورەتی خواردنەوە دەگەڕێتەوە، چالاکی دادەبەزێت، و دەرمان و رووداوەکانی ژیانیش هەن. گەڕانەوەی هەندێک لە رێژەیەک دوای ساڵەکان باوە — پرسیار هەرگیز نەتەوەکردنە، ئامرازە."] },
        { h2: "چی گۆڕیار دەکات", paras: ["زۆربەی گۆڕینەکان پزیشکین، نەک نەشتەرگەری: سەردانی پسپۆری خواردن، پێکهاتەی پرۆتینی یەکەم، بریناندنی خواردنەوەی سوورەتی، رێکخستنەوەی رەفتار، سەردانی دەرمان (بە تایبەتی دەرمانەکانی شەکرە و دەروونی)، پشکنینی رژێنی دەرەقی، و چالاکی بە هێواشی. سەردانی بەرەوپێش کاریگەرترە لە چاوەڕێکردن تا گەڕانەوەکە کۆببێتەوە."] },
        { h2: "کەی نەشتەرگەری راستکردنەوە بیر دەکرێتەوە", paras: ["بۆ هەندێک — بە گەڕانەوەیەکی گەورە، فراوانبوونی ئامراز یان گرێکە، یان ئەنجامی یەکەمی نەگونجاو — نەشتەرگەری راستکردنەوە هەڵبژاردنێکی رەسەن و کاریگەرە دوای هەڵسەنگاندنی تەواو. بەپێی هەر کەسێک جیا دەکرێتەوە، و مەترسییەکانی نەشتەرگەرییەوە دووبارە روون دەکرێنەوە. یەکەم هەنگاو لە هەموو دۆخێکدا هەمانە: هەڵسەنگاندنێکی راست و رێکخراو، نەک تەپاندنی خۆت."] }
      ],
      faqs: [
        { q: "ئایا گەڕانەوەی کێش ئاسایییە دوای نەشتەرگەری کێشکەمی؟", a: "هەندێک گەڕانەوە دوای ساڵەکان باوە. خاڵێکی پشکنینە، نەک شکست — زۆربەی دۆخەکان بە هەڵسەنگاندنی رێکخراو گۆڕیار دەکەن." },
        { q: "ئایا بە راستەوخۆ پێویستم بە نەشتەرگەری راستکردنەوەیە؟", a: "نەخێر — زۆربەی گۆڕینەکان پزیشکین: سەردانی خواردن، پێکهاتەی پرۆتین، رەفتار، سەردانی دەرمان، و چالاکی. نەشتەرگەری راستکردنەوە بۆ دۆخە هەڵبژێردراوەکانە دوای هەڵسەنگاندنی تەواو." },
        { q: "کەی بێم؟", a: "هەرکاتێک ئاراستەکە روون بوو — سەردانی بەرەوپێش کاریگەرترە لە چاوەڕێکردن. ئەکرێ کێشە ئێستاکان و هەر گۆڕانی دەرمانێک بهێنیت." }
      ],
      guideLinks: ["bariatric"],
      ctaTitle: "ئاراستەکە بەرەو لاوازییە؟",
      ctaBody: "هەڵسەنگاندنێکی رێکخراو زۆرجار هۆکارەکە دەڕوونێتەوە — و گۆڕینەکە دەستپێدەکات. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "colonoscopy-preparation-and-what-to-expect",
    service: "gi",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Colonoscopy Prep & What to Expect | Dr. Harman Nanekeli",
      metaDescription: "Colonoscopy step by step: the bowel-prep day, the procedure with sedation, polyp removal, and when results come back. Dr. Harman Nanekeli, Erbil.",
      title: "Colonoscopy: The Prep Day, the Procedure, the Results",
      dek: "The exam most people fear is the easy part — the prep day is the real work, and it is very doable with a plan.",
      sections: [
        { h2: "The prep day", paras: ["Bowel prep means clearing the colon so the camera sees a clean wall: a prescribed solution is drunk over several hours, with clear fluids only and no solid food. It is uncomfortable and keeps you near a bathroom — but it is finite, and good prep means a good exam; poor prep means the whole thing may need repeating."] },
        { h2: "The procedure", paras: ["With sedation you sleep through it: the scope advances gently, air opens the view, and the exam takes around twenty minutes. Polyps — the small growths that can turn into cancer over years — are removed painlessly during the exam and sent to pathology. You rest an hour afterwards and go home the same day; no driving that day."] },
        { h2: "Results and follow-up", paras: ["Biopsy and polyp results return within days to a week. The follow-up interval depends entirely on what was found: clean exam means a long interval; polyps mean a planned next look in a few years. Colonoscopy is prevention at its most concrete — it removes the problem before the problem becomes cancer."] }
      ],
      faqs: [
        { q: "Is colonoscopy painful?", a: "With sedation you sleep through the exam and feel little or nothing. The prep day is the uncomfortable part — and it is finite." },
        { q: "Why remove polyps if they are not cancer?", a: "Polyps are the growths cancer can arise from over years. Removing them during the exam breaks that chain — prevention in the most concrete sense." },
        { q: "How often do I need a colonoscopy?", a: "It depends entirely on what is found: a clean exam means a long interval, polyps mean a planned next look in a few years. Your report sets the schedule." }
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "A colonoscopy due — or overdue?",
      ctaBody: "Prep instructions tailored to you, the exam with sedation, and a clear follow-up plan. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "التحضير للمنظار القولوني وما تتوقعه | د. هرمان نانەکەلی",
      metaDescription: "التنظير القولوني خطوة بخطوة: يوم تحضير الأمعاء، الإجراء مع التخدير، إزالة الحليمات، ومتى تعود النتائج. د. هرمان نانەکەلی، أربيل.",
      title: "التنظير القولوني: يوم التحضير، الإجراء، النتائج",
      dek: "الفحص الذي يخاف منه معظم الناس هو الجزء السهل — يوم التحضير هو العمل الحقيقي، ويمكن إنجازه بخطة.",
      sections: [
        { h2: "يوم التحضير", paras: ["تحضير الأمعاء يعني تفريغ القولون ليرى الكاميرا جداراً نظيفاً: يُشرب محلول موصوف على مدى ساعات، بسوائل صافية فقط وبلا طعام صلب. إنه مزعج ويُبقيك قريباً من الحمام — لكنه محدود، والتحضير الجيد يعني فحصاً جيداً؛ والتحضير الضعيف قد يعني إعادة كل شيء."] },
        { h2: "الإجراء", paras: ["مع التخدير تنام طوال الفحص: يتقدم المنظار برفق، والهواء يفتح الرؤية، ويستغرق الفحص نحو عشرين دقيقة. الحليمات — النمو الصغير الذي قد يتحول إلى سرطان عبر سنوات — تُزال بلا ألم أثناء الفحص وتُرسل لعلم الأمراض. تستريح ساعة بعدها وتذهب للبيت في اليوم نفسه؛ بلا قيادة ذلك اليوم."] },
        { h2: "النتائج والمتابعة", paras: ["نتائج الخزعات والحليمات تعود خلال أيام إلى أسبوع. موعد المتابعة يعتمد كلياً على ما وُجد: فحص نظيف يعني فترة طويلة؛ وحليمات تعني نظرة تالية مخططة بعد سنوات. التنظير القولوني وقاية بأكثر صورها وضوحاً — يزيل المشكلة قبل أن تصبح سرطاناً."] }
      ],
      faqs: [
        { q: "هل التنظير القولوني مؤلم؟", a: "مع التخدير تنام طوال الفحص وتشعر بشيء قليل أو لا شيء. يوم التحضير هو الجزء المزعج — وهو محدود." },
        { q: "لماذا تُزال الحليمات إن لم تكن سرطاناً؟", a: "الحليمات هي النمو الذي قد ينشأ منه السرطان عبر سنوات. إزالتها أثناء الفحص تقطع السلسلة — وقاية بأكثر صورها وضوحاً." },
        { q: "كم مرة أحتاج التنظير؟", a: "يعتمد كلياً على ما يُوجد: فحص نظيف يعني فترة طويلة، وحليمات تعني نظرة تالية بعد سنوات. تقريرك يحدد الجدول." }
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "تنظير قولوني مستحق — أو متأخر؟",
      ctaBody: "تعليمات تحضير ملائمة لك، الفحص مع التخدير، وخطة متابعة واضحة. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "ئامادەبوون بۆ کۆلۆنۆسکۆپ و ئەوەی چاوەڕێت دەکات | د. هەرمان نانەکەلی",
      metaDescription: "کۆلۆنۆسکۆپ بە هەنگاو: رۆژی پاککردنەوەی لەدونی، نەشتەرگەرییەکە بە داری ئارامکەر، لابردنی پۆلیپ، و کەی ئەنجامەکان دەگەڕێنەوە. د. هەرمان نانەکەلی، هەولێر.",
      title: "کۆلۆنۆسکۆپ: رۆژی ئامادەبوون، نەشتەرگەرییەکە، ئەنجامەکان",
      dek: "ئەو پشکنینەی زۆربەی خەڵک لێی دەترسن بەشی ئاسایییە — رۆژی ئامادەبوون کاری راستەقینەیە، و بە پلانێک زۆر ئاسایییە.",
      sections: [
        { h2: "رۆژی ئامادەبوون", paras: ["ئامادەبوونی لەدونی یعنی پاککردنەوەی کۆلۆن تا کامێراکە دیواریەکی پاک ببینێت: چارەسەرێکی دیاریکراو بە چەند کاتژمێرێکدا دەخرێتەوە، تەنها بە خواردنەوەی روون و بەبێ خواردنی ئاسایی. ئارام نییە و نزیکی ئەو شوێنە دەمێنیتەوە — بەڵام کۆتایی هەیە، و ئامادەبوونی باش یعنی پشکنینی باش؛ ئامادەبوونی لاواز لەوانەیە واتای دووبارەکردنەوەی هەموو شتێک بێت."] },
        { h2: "کارەکە", paras: ["لەگەڵ داری ئارامکەردا لە نێو ئەو پشکنینەدا دەنۆت: ئامرازەکە بە هێواشی پێش دەچێت، هەوا رووناکی دەکاتەوە، و پشکنینەکە نزیکەی بیست خولەک دەخایەنێت. پۆلیپەکان — ئەو گەشە بچووکانەی دەتوانن لە ماوەی ساڵاندا شێرپەنجە بن — لە هەمان کاتدا بەبێ ژان دەبرێنەوە و بۆ پزیشکی نەشتەرگەری دەنێردرێن. دوای ئەوەیەک کاتژمێرێک دەئاراستیت و هەمان رۆژ دەچیتەوە ماڵەوە؛ ئەو رۆژە شۆفێری مەکە."] },
        { h2: "ئەنجام و شوێنکەوتن", paras: ["ئەنجامی بیۆپسی و پۆلیپ لە چەند رۆژەوە تا هەفتەیەک دەگەڕێنەوە. ماوەی شوێنکەوتن بە تەواوی بەپێی ئەوەیە کە دۆزرایەوە دەکرێت: پشکنینی پاک یعنی ماوەیەکی درێژ؛ و پۆلیپ یعنی سەیرکردنەوەیەکی پلانکراو لە چەند ساڵێکدا. کۆلۆنۆسکۆپ پاراستنیەکە بە روونترین شێوە — کێشەکە لادەبات پێش ئەوەی کێشەکە شێرپەنجە بێت."] }
      ],
      faqs: [
        { q: "ئایا کۆلۆنۆسکۆپ ژان دەدات؟", a: "لەگەڵ داری ئارامکەردا لە نێو پشکنینەکەدا دەنۆت و کەم یان هیچ هەست ناکەیت. رۆژی ئامادەبوون بەشی ناڕەحەتە — و کۆتایی هەیە." },
        { q: "بۆچی پۆلیپ دەبرێنەوە ئەگەر شێرپەنجە نین؟", a: "پۆلیپەکان ئەو گەشەیەن کە لە ماوەی ساڵاندا شێرپەنجە لەوان دەبن. لابردنیان لە هەمان کاتدا زنجیرەکە دەپچڕێت — پاراستن بە روونترین شێوە." },
        { q: "چەند جار پێویستم بە کۆلۆنۆسکۆپە؟", a: "بە تەواوی بەپێی ئەوەیە کە دەدۆزرێتەوە: پشکنینی پاک یعنی ماوەیەکی درێژ، و پۆلیپ یعنی سەیرکردنەوەیەکی پلانکراو لە چەند ساڵێکدا. راپۆرتەکەت جدولەکە دیاری دەکات." }
      ],
      guideLinks: ["colorectal"],
      ctaTitle: "کۆلۆنۆسکۆپت پێویستە — یان درێژکەوتە؟",
      ctaBody: "رێنمایی ئامادەبوونی تایبەت بە تۆ، پشکنینەکە بە داری ئارامکەر، و پلانی شوێنکەوتنی روون. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "breast-cancer-surgery-options",
    service: "breast",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Breast Cancer Surgery Options — Saving the Breast | Dr. Harman Nanekeli",
      metaDescription: "Breast-conserving surgery, mastectomy, lymph-node assessment, and reconstruction: how the operation is chosen and what each option means. Dr. Harman Nanekeli, Erbil.",
      title: "Breast Cancer Surgery: The Options, Clearly",
      dek: "For most women the operation is one of several sound options — and the choice is made with you, from the tumor's biology and your preference.",
      sections: [
        { h2: "Breast-conserving surgery", paras: ["When the lump allows it, removing only the lump with a safe margin — breast-conserving surgery — is equal in survival to removing the whole breast, followed by radiotherapy planning. The sentinel lymph-node check answers the one question that changes staging, through a small incision rather than a full clearance."] },
        { h2: "Mastectomy and reconstruction", paras: ["Mastectomy — removing the breast — is chosen when the disease is wide, multicentric, or when you prefer it; risk-reducing removal applies to high-risk situations. Reconstruction can be immediate or delayed, implant or your own tissue, and is planned with the cancer operation, not afterthought. None of these choices is made in a hurry."] },
        { h2: "The whole pathway", paras: ["Surgery is one step of a pathway: tissue diagnosis first, then the operation, then the oncology team's plan — hormone therapy, chemotherapy, or radiotherapy based on the tumor's receptors and stage. The lump being removed is the visible part; the plan treats the whole disease. Bring a family member to the planning visit — decisions land better together."] }
      ],
      faqs: [
        { q: "Is breast-conserving surgery as safe as mastectomy?", a: "For eligible tumors, survival is equal — the difference is the extent of the operation and the radiotherapy that follows. Eligibility is assessed from the tumor and your breast size." },
        { q: "Do all lymph nodes need removal?", a: "No — the sentinel check answers the staging question through a small incision when the nodes look clear, avoiding a full clearance and its arm swelling risk." },
        { q: "Can reconstruction happen at the same time?", a: "Often yes — immediate reconstruction is planned with the cancer operation when oncologically appropriate; delayed reconstruction is also a sound route." }
      ],
      guideLinks: ["breast"],
      ctaTitle: "A diagnosis — or a decision to make?",
      ctaBody: "Clear explanation of every option, with the tumor's biology and your preference both at the table. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "خيارات جراحة سرطان الثدي — حفظ الثدي | د. هرمان نانەکەلی",
      metaDescription: "الجراحة المحافظة على الثدي، الاستئصال، تقييم العقد اللمفاوية، وإعادة البناء: كيف تُختار العملية وماذا يعني كل خيار. د. هرمان نانەکەلی، أربيل.",
      title: "جراحة سرطان الثدي: الخيارات، بوضوح",
      dek: "معظم النساء العملية أحد خيارات سليمة متعددة — والاختيار يُتخذ معك، من بيولوجية الورم وتفضيلك.",
      sections: [
        { h2: "الجراحة المحافظة على الثدي", paras: ["عندما يسمح الورم، إزالة الورم فقط بهامش آمن — الجراحة المحافظة — مساوية في البقاء لإزالة الثدي كاملاً، يتبعها تخطيط العلاج الشعاعي. فحص العقد اللمفاوية الحراسية يجيب عن السؤال الوحيد الذي يغير تحديد المرحلة، عبر شق صغير بدل الإفراغ الكامل."] },
        { h2: "الاستئصال وإعادة البناء", paras: ["الاستئصال — إزالة الثدي — يُختار عندما يكون المرض عريضاً أو متعدد المراكز أو عندما تفضلينه؛ والإزالية المخففة للخطر تنطبق على حالات الخطر العالي. إعادة البناء قد تكون فورية أو مؤجلة، بزرع أو بنسيجك، وتُخطط مع عملية السرطان لا كتفكر لاحق. لا يُتخذ أي من هذه الخيارات على عجل."] },
        { h2: "المسار كاملاً", paras: ["الجراحة خطوة من مسار: تشنسيع الأنسجة أولاً، ثم العملية، ثم خطة فريق الأورام — العلاج الهرموني أو الكيماوي أو الشعاعي حسب مستقبلات الورم ومرحلته. الورم المرئي هو الجزء الذي يُزال؛ والخطة تعالج المرض كاملاً. أحضر فرد عائلة لزيارة التخطيط — القرارات تستقر معاً."] }
      ],
      faqs: [
        { q: "هل الجراحة المحافظة بقدر أمان الاستئصال؟", a: "للأورام المؤهلة، البقاء متساوٍ — الفرق في اتساع العملية والعلاج الشعاعي الذي يليها. الأهلية تُقيَّم من الورم وحجم ثديك." },
        { q: "هل تُزال كل العقد اللمفاوية؟", a: "لا — فحص العقد الحراسية يجيب عن سؤال تحديد المرحلة عبر شق صغير عندما تبدو العقد سليمة، متجنباً الإفراغ الكامل وخطر تورم الذراع." },
        { q: "هل إعادة البناء ممكنة في الوقت نفسه؟", a: "غالباً نعم — إعادة البناء الفورية تُخطط مع عملية السرطان عندما يناسب ذلك أورامياً؛ والمؤجلة أيضاً مسار سليم." }
      ],
      guideLinks: ["breast"],
      ctaTitle: "تشخيص — أو قرار يجب اتخاذه؟",
      ctaBody: "شرح واضح لكل خيار، ببيولوجية الورم وتفضيلك كليهما على الطاولة. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "هەڵبژاردنەکانی نەشتەرگەری شێرپەنجەی مەمک — پاراستنی مەمک | د. هەرمان نانەکەلی",
      metaDescription: "نەشتەرگەری پاراستنی مەمک، دەرخستنی مەمک، پشکنینی رژێنەکانی لیمفاوی، و دروستکردنەوە: چۆن کارەکە هەڵدەبژێرێت و واتای هەر هەڵبژاردنێک چییە. د. هەرمان نانەکەلی، هەولێر.",
      title: "نەشتەرگەری شێرپەنجەی مەمک: هەڵبژاردنەکان، بە روونی",
      dek: "بۆ زۆربەی ئافرەتان کارەکە یەکێکە لە چەند هەڵبژاردنێکی دروستەوە — و هەڵبژاردنەکە لەگەڵ تۆ دەکرێت، لە بایۆلۆژیا گرێکەوە و حەزی تۆیە.",
      sections: [
        { h2: "نەشتەرگەری پاراستنی مەمک", paras: ["کاتێک گرێی مەمک رێگە دەدات، تەنها لابردنی گرێی مەمک بە پاراستنێکی سەلامەت — نەشتەرگەری پاراستنی مەمک — لە ژیاندا هاوتای لابردنی تەواوی مەمکە، و دواییدا پلانی چارەسەری تیشکی (رادیۆتێراپی) دێت. پشکنینی رژێنەکانی لیمفاوی سەرەکی وەڵامی ئەو پرسیارەی دەدات کە پلەبەندی دەگۆڕێت، بە برینێکی بچووک لە جیاتی لابردنی تەواو."] },
        { h2: "دەرخستنی مەمک و دروستکردنەوە", paras: ["دەرخستنی مەمک هەڵدەبژێرێت کاتێک نەخۆشییەکە فراوانە، چەند شوێنە، یان کاتێک تۆ حەزت لێیە؛ لابردنی کەمکەرەوەی مەترسی بۆ دۆخەکانی مەترسی بەرز دەگونجێت. دروستکردنەوەی مەمک دەتوانێت هەمان کات بێت یان دواتر، بە مێش یان بە بافتی خۆت، و لەگەڵ کاری شێرپەنجەکەدا دەپلانێت، نەک وەک بیرۆکەیەکی دوای کار. هیچ یەکێک لەم هەڵبژاردنانە بە خێرایی ناکرێت."] },
        { h2: "رێگایەکە بە تەواوی", paras: ["نەشتەرگەرییەکە هەنگاوێکە لە رێگایەکدا: دیاریکردنی بافت یەکەمە، پاشان کارەکە، پاشان پلانی تیمی ئۆنکۆلۆژی — دەرمانی هۆرمۆن یان کیمۆتێراپی یان چارەسەری تیشکی بەپێی وەرگرەکانی گرێکە و پلەکە. گرێی مەمکی دەرکەوتوو ئەو بەشەیەی دەبینرێت؛ پلانەکە بە تەواوی نەخۆشییەکە چارەسەر دەکات. بەخێزانێک بۆ سەردانی پلانکردن بگەهێنە — بڕیارەکان لەگەڵ یەکتردا باشتر دادەنێنەوە."] }
      ],
      faqs: [
        { q: "ئایا نەشتەرگەری پاراستنی مەمک وەک دەرخستنی مەمک سەلامەتە؟", a: "بۆ گرێ گونجاوەکان، ژیان هاوتایە — جیاوازییەکە لە فراوانی کارەکە و چارەسەری تیشکیی دواییدایە. گونجاویی لە گرێکەوە و قەبارەی مەمکەکەتەوە هەڵدەسەنگرێت." },
        { q: "ئایا هەموو رژێنەکانی لیمفاوی دەبرێنەوە؟", a: "نەخێر — پشکنینی سەرەکی وەڵامی پرسیاری پلەبەندی دەدات بە برینێکی بچووک کاتێک رژێنەکان سەلامەت دیارن، و لابردنی تەواو و مەترسی ورمکردنەوەی دەست لادەبات." },
        { q: "ئایا دروستکردنەوەی مەمک لە هەمان کات دەکرێت؟", a: "زۆرجار بەڵێ — دروستکردنەوەی هەمان کات لەگەڵ کاری شێرپەنجەکەدا دەپلانێت کاتێک گونجاوی ئۆنکۆلۆژیایی هەبێت؛ و دوای کاریش رێگایەکی دروستە." }
      ],
      guideLinks: ["breast"],
      ctaTitle: "دیاریکردنێک — یان بڕیارێک دەبێت بگیرێتەوە؟",
      ctaBody: "روونکردنەوەی هەموو هەڵبژاردنەکان، لەگەڵ بایۆلۆژیا گرێکە و حەزی تۆ لەسەر مێزەکە. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "hydrocele-diagnosis-and-treatment",
    service: "hernia",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Hydrocele — Painless Scrotal Swelling | Dr. Harman Nanekeli",
      metaDescription: "A painless swelling of the scrotum: what a hydrocele is, how ultrasound settles the diagnosis, and the small day-case operation that fixes it. Dr. Harman Nanekeli, Erbil.",
      title: "Hydrocele: Painless Swelling, Simple Fix",
      dek: "A fluid-filled swelling that grows slowly and hurts rarely — and a small day-case operation that resolves it definitively.",
      sections: [
        { h2: "What it is", paras: ["A hydrocele is fluid collecting around the testicle: the scrotum feels heavy, smooth, and full — it does not hurt, and it grows slowly over months or years. It can follow an infection or a hernia repair, or simply come with age. It is benign — but any new scrotal swelling deserves an examination and an ultrasound, because the testicle itself must be checked."] },
        { h2: "The diagnosis", paras: ["Examination and ultrasound settle it in one visit: the fluid surrounds the testicle and light passes through it — while solid lumps do neither. The ultrasound also screens for hernia, varicocele, and anything inside the testicle itself. When the fluid is tense and heavy, or fertility matters, surgery is discussed."] },
        { h2: "The treatment", paras: ["The definitive fix is a small day-case operation: the sac is opened and the fluid drained, and the sac is closed off to prevent recurrence. You go home the same day with support underwear and light activity for a few days. Aspiration alone is reserved for those unfit for surgery — it reliably returns."] }
      ],
      faqs: [
        { q: "Does a hydrocele need surgery?", a: "Not always — small comfortable ones can be observed. Tension, heaviness, size, or fertility concerns tip the balance toward the day-case operation." },
        { q: "Could the swelling be something worse?", a: "Most scrotal swellings are benign — but any new swelling deserves examination and ultrasound to check the testicle itself." },
        { q: "How long is recovery?", a: "Day-case: home the same day, light activity a few days, support underwear. Most return to normal activity within a week." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "A swelling you have been ignoring?",
      ctaBody: "One visit — examination and ultrasound — settles what it is and what to do. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "الاستسقاء — تورم كيس الصفن غير المؤلم | د. هرمان نانەکەلی",
      metaDescription: "تورم غير مؤلم في كيس الصفن: ما هو الاستسقاء، وكيف يحسم الموجات فوق الصوتية التشخيص، والعملية الصغيرة في اليوم نفسه التي تحله. د. هرمان نانەکەلی، أربيل.",
      title: "الاستسقاء: تورم غير مؤلم، حل بسيط",
      dek: "تورم مملوء بالسوائل ينمو ببطء ونادراً ما يؤلم — وعملية صغيرة في اليوم نفسه تحله نهائياً.",
      sections: [
        { h2: "ما هو", paras: ["الاستسقاء تجمع سوائل حول الخصية: يصبح كيس الصفن ثقيلاً وأملس وممتلئاً — لا يؤلم، وينمو ببطء عبر أشهر أو سنوات. قد يعقب عدوى أو إصلاح فتق، أو يأتي مع العمر ببساطة. إنه حميد — لكن أي تورم جديد في كيس الصفن يستحق فحصاً وموجات فوق الصوتية، لأن الخصية نفسها يجب فحصها."] },
        { h2: "التشخيص", paras: ["الفحص والموجات فوق الصوتية يحسمانه في زيارة واحدة: السائل يحيط بالخصية والضوء يخترقه — بينما الكتل الصلبة لا تفعل ذلك. والموجات تفحص أيضاً الفتق والدوالي وأي شيء داخل الخصية نفسها. عندما يكون السائل مشدوداً وثقيلة، أو يهم الخصوبة، تُناقش الجراحة."] },
        { h2: "العلاج", paras: ["الحل النهائي عملية صغيرة في اليوم نفسه: يُفتح الكيس ويُصرَف السائل، ويُغلق الكيس لمنع الانتكاس. تعود للبيت في اليوم نفسه بملابس داعمة ونشاط خفيف لبضعة أيام. البزل وحده لمن لا يحتملون الجراحة — ويعود بموثوقية."] }
      ],
      faqs: [
        { q: "هل الاستسقاء يحتاج جراحة؟", a: "ليس دائماً — الصغيرة المريحة يمكن مراقبتها. الشد والثقل والحجم أو مخاوف الخصوبة ترجّح العملية في اليوم نفسه." },
        { q: "هل قد يكون التورم شيئاً أسوأ؟", a: "أغلب تورمات كيس الصفن حميدة — لكن أي تورم جديد يستحق فحصاً وموجات فوق الصوتية لفحص الخصية نفسها." },
        { q: "كم تستغرق فترة التعافي؟", a: "في اليوم نفسه: البيت في اليوم نفسه، نشاط خفيف لبضعة أيام، ملابس داعمة. معظم الناس يعودون لنشاطهم الطبيعي خلال أسبوع." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "تورم تتجاهله منذ فترة؟",
      ctaBody: "زيارة واحدة — فحص وموجات فوق الصوتية — تحدد ما هو وما يجب فعله. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "کۆکردنەوەی ئاو لە هێلکەدا (هایدرۆسێل) — قوڕبوونەوەی بێ ژان | د. هەرمان نانەکەلی",
      metaDescription: "قوڕبوونەوەیەکی بێ ژان لە کیسەی هێلکەدا: هایدرۆسێل چییە، چۆن سۆنار دیاریکردنەکە دادەنێت، و نەشتەرگەرییەکی بچووکی هەمان رۆژ کە چاکی دەکاتەوە. د. هەرمان نانەکەلی، هەولێر.",
      title: "هایدرۆسێل: قوڕبوونەوەی بێ ژان، چارەسەری ئاسایی",
      dek: "قوڕبوونەوەیەکی پڕ لە ئاو کە بە هێواشی گەورە دەبێت و کەم ژان دەدات — و نەشتەرگەرییەکی بچووکی هەمان رۆژ کە بە راستەقینە چاکی دەکاتەوە.",
      sections: [
        { h2: "چییە", paras: ["هایدرۆسێل کۆکردنەوەی ئاوە دەوروبەری هێلکەدا: کیسەی هێلکە قورس و هموار و پڕ هەست دەکرێت — ژان نادات، و لە ماوەی مانگ یان ساڵاندا بە هێواشی گەورە دەبێت. دەتوانێت دوای هەوکردنێک یان چاککردنەوەی فتقێک بێت، یان تەنها لەگەڵ تەمەندا بێت. کەلێنە — بەڵام هەموو قوڕبوونەوەیەکی نوێی کیسەی هێلکە شایستەی پشکنین و سۆنارە، چونکی هێلکەکە خۆی دەبێت بپچڕێتەوە."] },
        { h2: "دیاریکردنەکە", paras: ["پشکنین و سۆنار لە یەک سەرداندا دادەنێتەوە: ئاوەکە دەوری هێلکەکەی دەگرێتەوە و رووناکی بە تێیدا تێدەپەڕێت — کاتێک گرێ سەختەکان هەردووکی ناکەن. سۆنارەکە فتق و وریدی فراوان و هەر شتێک لە ناو هێلکەکەداش دەپچڕێتەوە. کاتێک ئاوەکە کێشی و قورسە، یان دەچێتە دەوری بەباڵەوە، نەشتەرگەرییەکە قسە لێ دەکرێت."] },
        { h2: "چارەسەرەکە", paras: ["چارەسەری راستەقینە نەشتەرگەرییەکی بچووکی هەمان رۆژە: کیسەکە دەکرێتەوە و ئاوەکە دەبارێتەوە، و کیسەکە دادەخرێتەوە بۆ ئەوەی دووبارە نەبێتەوە. هەمان رۆژ دەچیتەوە ماڵەوە لەگەڵ جلی پشتگیر و چالاکییەکی سووک بۆ چەند رۆژێک. بارکردنەوەی تەنها بۆ ئەو کەسانەی گونجاوی نەشتەرگەریان نییە — بە دڵنیایی دەگەڕێتەوە."] }
      ],
      faqs: [
        { q: "ئایا هایدرۆسێل پێویستی بە نەشتەرگەرییە؟", a: "هەمیشە نەخێر — بچووکە ئارامەکان دەکرێت سەیر بکرێن. کێش و قورسی و قەبارە یان نیگەرانی بەباڵەوە ئاماژە بۆ نەشتەرگەرییەکی هەمان رۆژن." },
        { q: "ئایا لەوانەیە قوڕبوونەوەکە شتێکی تر بێت؟", a: "زۆربەی قوڕبوونەوەکانی کیسەی هێلکە کەلێنن — بەڵام هەموو قوڕبوونەوەیەکی نوێ شایستەی پشکنین و سۆنارە بۆ پشکنینی هێلکەکەی خۆی." },
        { q: "چەند کات چاکبوونەوەکە دەخایەنێت؟", a: "هەمان رۆژ: ماڵەوە هەمان رۆژ، چالاکی سووک چەند رۆژێک، جلی پشتگیر. زۆربەی خەڵک لە ماوەی هەفتەیەکدا بە چالاکی ئاساییان دەگەڕێنەوە." }
      ],
      guideLinks: ["hernia"],
      ctaTitle: "قوڕبوونەوەیەکت هەیە کە لەبەرچوویت؟",
      ctaBody: "سەردانێکیەک — پشکنین و سۆنار — دیاری دەکات چییە و چی دەبێت بکرێت. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "wound-infection-after-surgery",
    service: "wounds",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Wound Infection After Surgery — Signs & Timing | Dr. Harman Nanekeli",
      metaDescription: "Redness, heat, discharge, or fever after an operation: the signs of wound infection, the 72-hour rule, and when it is an emergency. Dr. Harman Nanekeli, Erbil.",
      title: "Wound Infection After Surgery: Know the Signs Early",
      dek: "Most surgical wounds heal quietly. When they do not, the signs appear on a schedule — and early attention makes treatment simple.",
      sections: [
        { h2: "The signs and the clock", paras: ["Wound infection declares itself days 3–7 after surgery: spreading redness around the incision, warmth, swelling, increasing pain rather than decreasing, a discharge that turns cloudy or foul, and fever. Mild redness in the first two days is normal inflammation — the pattern that worsens after day three is the one that means infection. Photograph the wound daily if you are unsure: progression is easier to see in sequence."] },
        { h2: "What to do", paras: ["Call, do not wait: early infection is often managed with opening a few stitches, draining, dressings, and a course of antibiotics — the wound still heals, sometimes with a wider scar. Keeping the wound clean and dry, following dressing instructions, and controlling sugar if diabetic are the daily work of prevention. Never apply unprescribed creams or powders to a surgical wound."] },
        { h2: "When it is an emergency", paras: ["Spreading redness beyond the incision with fever, blackening skin, severe pain out of proportion, or pus tracking deep needs same-day surgical review. Infections in patients with diabetes, on immunosuppression, or with obesity deserve lower thresholds for calling — the same signs mean more."] }
      ],
      faqs: [
        { q: "How long does a surgical wound take to heal?", a: "Most settle within 10–14 days with quiet healing: mild redness early is normal. The pattern that worsens after day three is what matters." },
        { q: "Does a wound infection mean the surgery failed?", a: "No — it is a treatable complication of healing. Early attention keeps it simple; delay is what makes it complex." },
        { q: "Which signs mean the emergency room now?", a: "Spreading redness with fever, blackening skin, severe disproportionate pain, or deep pus — same-day surgical assessment." }
      ],
      guideLinks: ["wounds"],
      ctaTitle: "A wound that is not healing quietly?",
      ctaBody: "Same-week review usually keeps it simple — bring a photo taken today and one taken two days ago. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "عوى الجرح بعد الجراحة — العلامات والتوقيت | د. هرمان نانەکەلی",
      metaDescription: "احمرار أو حرارة أو إفرازات أو حمى بعد عملية: علامات عوى الجرح، قاعدة ٧٢ ساعة، ومتى تكون حالة طارئة. د. هرمان نانەکەلی، أربيل.",
      title: "عوى الجرح بعد الجراحة: اعرف العلامات مبكراً",
      dek: "معظم الجروح الجراحية تلتئم بهدوء. وعندما لا تلتئم، تظهر العلامات على جدول — والانتباه المبكر يجعل العلاج بسيطاً.",
      sections: [
        { h2: "العلامات والساعة", paras: ["عوى الجرح تعلن نفسها في الأيام ٣–٧ بعد الجراحة: احمرار منتشر حول الشق، حرارة، تورم، ألم متزايد بدل أن ينخفض، إفرازات تصبح عكرة أو كريهة الرائحة، وحمى. احمرار خفيف في اليومين الأولين التهاب طبيعي — النمط الذي يزداد سوءاً بعد اليوم الثالث هو ما يعني عوى. صوّر الجرح يومياً إن كنت متردداً: التطور أسهل رؤيته في صور متتابعة."] },
        { h2: "ماذا تفعل", paras: ["اتصل، لا تنتظر: العوى المبكرة غالباً تُدار بفتح بعض الغرز والصرف وضمادات ودورة مضادات حيوية — الجرح يلتئم أيضاً، أحياناً بندبة أوسع. إبقاء الجرح نظيفاً وجافاً، وتعليمات الضمادات، وضبط السكر عند مرضى السكري هي العمل اليومي للوقاية. لا تضع كريماً أو مسحوقاً غير موصوف على جرح جراحي أبداً."] },
        { h2: "متى تكون حالة طارئة", paras: ["احمرار منتشر خارج الشق مع حمى، اسوداد الجلد، ألم شديد مفرط، أو قيح يتعمق يحتاج مراجعة جراحية في اليوم نفسه. العدوى عند مرضى السكري أو من يتناولون مثبطات المناعة أو السمنة تستحق عتبة أقل للاتصال — العلامات نفسها تعني أكثر."] }
      ],
      faqs: [
        { q: "كم يستغرق التئام الجرح الجراحي؟", a: "معظمها يستقر خلال ١٠–١٤ يوماً بهدوء: احمرار خفيف مبكراً طبيعي. النمط الذي يزداد بعد اليوم الثالث هو ما يهم." },
        { q: "هل عوى الجرح تعني فشل الجراحة؟", a: "لا — إنها مضاعفة قابلة للعلاج في التئام. الانتباه المبكر يبقيها بسيطة؛ التأخير هو ما يعقدها." },
        { q: "ما العلامات التي تعني غرفة الطوارئ الآن؟", a: "احمرار منتشر مع حمى، اسوداد الجلد، ألم شديد مفرط، أو قيح عميق — تقييم جراحي في اليوم نفسه." }
      ],
      guideLinks: ["wounds"],
      ctaTitle: "جرح لا يلتئم بهدوء؟",
      ctaBody: "مراجعة في الأسبوع نفسه تبقي الأمر بسيطاً عادةً — أحضر صورة اليوم وصورة قبل يومين. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "هەوکردنی برین دوای نەشتەرگەری — نیشانەکان و کات | د. هەرمان نانەکەلی",
      metaDescription: "سوری، گەرمی، دەرهێنان، یان تا دوای نەشتەرگەرییەک: نیشانەکانی هەوکردنی برین، یاسای٧٢ کاتژمێر، و کەی داروخانەیە. د. هەرمان نانەکەلی، هەولێر.",
      title: "هەوکردنی برین دوای نەشتەرگەری: نیشانەکان بە زووی بناسەوە",
      dek: "زۆربەی برینەکانی نەشتەرگەری بە ئارامی چاک دەبنەوە. کاتێک ناکەن، نیشانەکان بە جدولێک دەردەکەون — و تێبینی بەرەوپێش چارەسەری ئاسایی دەکات.",
      sections: [
        { h2: "نیشانەکان و کاتەکە", paras: ["هەوکردنی برین لە رۆژەکانی ٣–٧ی دوای نەشتەرگەریدا دەردەکەوێت: بوونەوەی سوری دەوروبەری برینەکەدا، گەرمی، وەرمکردنەوە، ژانی زیادە لە جیاتی کەمبوون، دەرهێنانێک کە رەنگی تۆخ یان بێزار دەبێت، و تا. سورییەکی کەم لە دوو رۆژی یەکەمدا هەوکردنی ئاسایییە — ئەو شێوازەی دوای رۆژی سێیەم زیاد دەبێت ئەوەیە کە واتای هەوکردنی. هەر رۆژ وێنەی برینەکە بگرە ئەگەر دودەلت هەبوو: گۆڕان لە ریزە وێنەکاندا ئاساتر دەبینرێت."] },
        { h2: "چی بکەیت", paras: ["پەیوەندی بکە، چاوەڕێ مەکە: هەوکردنی بەرەوپێش زۆرجار بە کردنەوەی هەندێک تیک، دەرهێنان، پۆش، و کوورسی ئانتیبیۆتیک رێک دەخرێتەوە — برینەکە هێشتا چاک دەبێتەوە، هەندێک جار بە برینێکی فراوانتر. پاک و وشک هێشتنی برینەکە، شوێنکەوتنی رێنمایی پۆشەکان، و رێکخستنی شەکرە ئەگەر شەکرەت هەبوو، کاری رۆژانەی پاراستنە. هەرگیز کرێم یان خولی نەگونجاو بەسەر برینی نەشتەرگەریدا مەکە."] },
        { h2: "کەی داروخانەیە", paras: ["بوونەوەی سوری دەرەوەی برینەکە لەگەڵ تا، رەشبوونی پەست، ژانی توندی نەگونجاو، یان پیی قووڵ پێویستی بە سەردانی نەشتەرگەری هەمان رۆژە. هەوکردن لە کەسانی بە شەکرە، لەسەر داری دابەزاندنی پاراستن، یان بە چەوری لایان پێویستی بە ئاستی نزمتری پەیوەندیان هەیە — هەمان نیشانەکان واتای زیاتریان تێدایە."] }
      ],
      faqs: [
        { q: "برینی نەشتەرگەری چەند کات دەخایەنێت تا چاک بێتەوە؟", a: "زۆربە لە ماوەی ١٠–١٤ رۆژدا بە ئارامی دادەنێتەوە: سورییەکی کەم لە سەرەتا ئاسایییە. ئەو شێوازەی دوای رۆژی سێیەم زیاد دەبێت ئەوەیە کە گرنگە." },
        { q: "ئایا هەوکردنی برین واتای شکستی نەشتەرگەرییەکەیە؟", a: "نەخێر — کێشەیەکی چارەسەرکراوی چاکبوونەوەیە. تێبینی بەرەوپێش سادەی دەهێڵێتەوە؛ درێژخستن ئەوەیە کە ئاڵوگۆڕی دەکات." },
        { q: "کوو نیشانەکان واتای ئێستا داروخانەن؟", a: "بوونەوەی سوری لەگەڵ تا، رەشبوونی پەست، ژانی توندی نەگونجاو، یان پیی قووڵ — هەڵسەنگاندنی نەشتەرگەری هەمان رۆژ." }
      ],
      guideLinks: ["wounds"],
      ctaTitle: "برینێکت هەیە کە بە ئارامی چاک نابێتەوە؟",
      ctaBody: "سەردانی هەفتەیەک زۆرجار سادەی دەهێڵێتەوە — وێنەی ئێستا و وێنەی دوو رۆژ پێش بگەهێنە. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "keyhole-vs-open-when-open-is-better",
    service: "laparoscopy",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Keyhole vs Open Surgery — When Open Is the Better Choice | Dr. Harman Nanekeli",
      metaDescription: "Keyhole surgery has clear advantages — but some situations are safer or better through an open incision. An honest comparison. Dr. Harman Nanekeli, Erbil.",
      title: "Keyhole or Open? The Honest Comparison",
      dek: "Keyhole is the default for good reasons — and a surgeon who never converts to open is a surgeon who has not operated enough. Here is how the choice is really made.",
      sections: [
        { h2: "Why keyhole usually wins", paras: ["Small incisions mean less pain, shorter stay, earlier return to work and food, fewer wound complications, and better scars — decades of evidence stand behind this. For gallbladder, hernia, appendix, and most diagnostic work, laparoscopy is the standard of care."] },
        { h2: "When open is better", paras: ["Emergency surgery with hemodynamic instability, very large tumors, dense adhesions from previous operations, uncontrolled bleeding, some cancers requiring wider clearance, and hostile abdomens all favor open surgery — it gives the surgeon control, exposure, and speed when those matter most. Conversion from keyhole to open is not a failure: it is a safety decision made in the moment, and it should be explained as one."] },
        { h2: "How the decision is made", paras: ["The choice comes from your scan, your history, the urgency, and the surgeon's honest assessment of both routes — including their own experience. Ask directly: what would make you convert, and what does that mean for my recovery? A surgeon who answers plainly is a surgeon who plans for both."] }
      ],
      faqs: [
        { q: "Is keyhole always better than open?", a: "No — keyhole usually wins, but emergencies, large tumors, dense adhesions, bleeding, and some cancers are safer or better open. The route serves the patient, not the other way round." },
        { q: "What does conversion to open mean?", a: "It is a safety decision made during surgery when keyhole cannot proceed safely — not a failure. It should be explained to you as one." },
        { q: "Is recovery longer after open surgery?", a: "Generally yes — a longer incision means a longer early recovery. The trade is deliberate: control and safety when they matter most." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "Which route suits your case?",
      ctaBody: "Bring your scan — an honest answer about keyhole, open, and what would change the plan. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "الجراحة بالمناظير مقابل المفتوحة — متى تكون المفتوحة أفضل | د. هرمان نانەکەلی",
      metaDescription: "جراحة المناظير لها مزايا واضحة — لكن بعض المواقف أكثر أماناً أو أفضل عبر شق مفتوح. مقارنة صادقة. د. هرمان نانەکەلی، أربيل.",
      title: "بالمناظير أم مفتوحة؟ المقارنة الصادقة",
      dek: "المناظير هي الخيار الافتراضي لأسباب وجيهة — وجراح لا يحول أبداً إلى المفتوح هو جراح لم يشترط كفايته. هكذا يُتخذ الاختيار فعلاً.",
      sections: [
        { h2: "لماذا تفوز المناظير عادةً", paras: ["الشقوق الصغيرة تعني ألماً أقل، إقامة أقصر، عودة أسرع للعمل والطعام، مضاعفات جرح أقل، وندبات أفضل — عقود من الأدلة خلف هذا. للمرارة والفتق والزائدة ومعظم العمل التشخيصي، المناظير هي معيار الرعاية."] },
        { h2: "متى تكون المفتوحة أفضل", paras: ["الجراحة الطارئة مع عدم استقرار الدورة الدموية، الأورام الكبيرة جداً، الالتصاقات الكثيفة من عمليات سابقة، نزيف لا يُسيطر عليه، بعض السرطانات التي تتطلب إفراغاً أوسع، والبطون العدائية كلها ترجّح الجراحة المفتوحة — تمنح الجراح السيطرة والرؤية والسرعة عندما تهم أكثر. التحويل من المناظير إلى المفتوح ليس فشلاً: إنه قرار أمان يُتخذ في اللحظة، ويجب شرحه كذلك."] },
        { h2: "كيف يُتخذ القرار", paras: ["الاختيار يأتي من صورتك، تاريخك، الاستعجال، وتقييم الجراح الصادق للمسارين — بما في ذلك خبرته هو. اسأل مباشرة: ما الذي يجعلك تتحول، وماذا يعني ذلك لتعافي؟ جراح يجيب بوضوح هو جراح يخطط لكليهما."] }
      ],
      faqs: [
        { q: "هل المناظير دائماً أفضل من المفتوحة؟", a: "لا — المناظير تفوز عادةً، لكن الطوارئ والأورام الكبيرة والالتصاقات الكثيفة والنزيف وبعض السرطانات أكثر أماناً أو أفضل مفتوحاً. المسار يخدم المريض لا العكس." },
        { q: "ماذا يعني التحويل إلى المفتوحة؟", a: "قرار أمان يُتخذ أثناء الجراحة عندما لا يمكن المضي بالمناظير بأمان — ليس فشلاً. ويجب شرحه لك كذلك." },
        { q: "هل التعافي أطول بعد الجراحة المفتوحة؟", a: "عموماً نعم — شق أطول يعني تعافياً مبكراً أطول. المقايضة مقصودة: السيطرة والأمان عندما يهمان أكثر." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "أي مسار يناسب حالتك؟",
      ctaBody: "أحضر صورتك — إجابة صادقة عن المناظير والمفتوحة وما الذي يغير الخطة. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "کلیلچی بەرامبەر بە شێوازی کرانەوە — کەی بە شێوازی کرانەوە باشترە | د. هەرمان نانەکەلی",
      metaDescription: "نەشتەرگەری کلیلچی سوودی روونی هەیە — بەڵام هەندێی دۆخ سەلامەتتر یان باشترن بە برینی بە شێوازی کرانەوە. بەراوردێکی راست. د. هەرمان نانەکەلی، هەولێر.",
      title: "کلیلچی یان بە شێوازی کرانەوە؟ بەراوردی راست",
      dek: "کلیلچی هەڵبژاردنی بنەڕەتییە بۆ هۆکاری راستن — و نەشتەرگەرێک کە هەرگیز ناگۆڕێتەوە بۆ شێوازی کرانەوە نەشتەرگەرێکە کە بەس لێنەکراوە. ئەمە چۆنیەتی هەڵبژاردنەکەی راستەقینە.",
      sections: [
        { h2: "بۆچی کلیلچی زۆرجار دەباتەوە", paras: ["برینی بچووک یعنی ژانی کەمتر، مایەوەی کورتر، گەڕانەوەی خێراتر بۆ کار و خواردن، کێشەی برینی کەمتر، و برینی باشتر — چەندین دەیەک بەڵگە لە پشتی ئەمەیە. بۆ تورەگەی زەرداو، فتق، زائیدەی دووایی، و زۆربەی کاری دیاریکردن، نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) پێوەنی پاراستنە."] },
        { h2: "کەی بە شێوازی کرانەوە باشترە", paras: ["نەشتەرگەری داروخانەیی لەگەڵ نەوەستبوونی دەروونی گشتی (هێماودینامیک)، گرێ گەورە زۆر، لەپەچاندنی قووڵ لە نەشتەرگەرییە کۆنەکانەوە، خوێنڕۆشتنی وەستانە، هەندێک شێرپەنجەی پێویستی بە لابردنی فراوانتر، و سکی دوژمن هەمووی رێگە بۆ نەشتەرگەری بە شێوازی کرانەوە دەدەن — کۆنترۆڵ و بینین و خێرایی بۆ نەشتەرگەرەکە دەدات کاتێک گرنگترن. گۆڕینەوە لە کلیلچیەوە بۆ شێوازی کرانەوە شکست نییە: بڕیارێکی سەلامەتییە کە لە هەمان کاتدا دەکرێت، و دەبێت وەک ئەوە روون بکرێتەوە."] },
        { h2: "چۆن بڕیارەکە دەکرێت", paras: ["هەڵبژاردنەکە لە وێنەکەت، مێژووت، خێرایی، و هەڵسەنگاندنی راستی نەشتەرگەرەکەی هەردوو رێگاکەوە دێت — بە تایبەتی ئەزموونی خۆی. راستەوخۆ بپرسە: چی وای دەکات بگۆڕیتەوە، و ئەوە واتای چی بۆ چاکبوونەوەکەم هەیە؟ نەشتەرگەرێک کە روون وەڵام دەدات نەشتەرگەرێکە کە بۆ هەردووکی دەپلانێت."] }
      ],
      faqs: [
        { q: "ئایا کلیلچی هەمیشە باشترە لە شێوازی کرانەوە؟", a: "نەخێر — کلیلچی زۆرجار دەباتەوە، بەڵام داروخانەییەکان و گرێ گەورەکان و لەپەچاندنی قووڵ و خوێنڕۆشتن و هەندێک شێرپەنجە سەلامەتترن یان باشترن بە شێوازی کرانەوە. رێگاکە نەخۆش دەخاتە سەر، نەک پێچەوانە." },
        { q: "گۆڕینەوە بۆ شێوازی کرانەوە واتای چییە؟", a: "بڕیارێکی سەلامەتییە کە لە کاتی نەشتەرگەریدا دەکرێت کاتێک ناتوانرێت بە کلیلچی بە سەلامەتی بەردەوام بێت — شکست نییە. و دەبێت وەک ئەوە روون بکرێتەوە." },
        { q: "ئایا چاکبوونەوەکە درێژترە دوای نەشتەرگەری بە شێوازی کرانەوە؟", a: "بە گشتی بەڵێ — برینێکی درێژتر یعنی چاکبوونەوەیەکی سەرەتایی درێژتر. ئەو بازاڕکردنە بە ئامانجە: کۆنترۆڵ و سەلامەتی کاتێک گرنگترن." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "کوو رێگایەک گونجای دۆخی تۆیە؟",
      ctaBody: "وێنەکەت بهێنە — وەڵامێکی راست دەربارەی کلیلچی و بە شێوازی کرانەوە و ئەوەی پلانەکە دەگۆڕێت. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "when-gallstones-need-surgery",
    service: "gallbladder",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "When Gallstones Need Surgery — and When to Watch | Dr. Harman Nanekeli",
      metaDescription: "Silent gallstones vs symptomatic ones: which attacks and complications make surgery the right call, and why waiting has costs. Dr. Harman Nanekeli, Erbil.",
      title: "Gallstones: When Surgery Is the Right Call",
      dek: "Not every stone needs an operation — but the ones that cause attacks or complications do, and the timing matters more than most people think.",
      sections: [
        { h2: "Silent stones", paras: ["Stones found incidentally — never having caused an attack — can often be observed with dietary advice and a plan. A minority declare themselves over years; the risk calculus depends on stone size, count, and the gallbladder wall. Observation is a plan, not neglect."] },
        { h2: "The stones that operate", paras: ["Biliary colic — meal-triggered pain that lasts hours — means the gallbladder is being obstructed, and each attack raises the risk of the next stage: inflammation of the gallbladder, stones entering the bile duct, pancreatitis, or jaundice. Once symptoms start, surgery is recommended rather than waiting for a complication: keyhole removal is routine, and emergency surgery is harder than planned surgery."] },
        { h2: "Why timing matters", paras: ["Complicated gallbladder disease — severe inflammation, empyema, perforation, or a stone in the duct — turns a day-case operation into a longer admission with more risk. The right time for surgery is the elective window after a first clear pattern of attacks. Bring your ultrasound and attack history to the visit — the decision is made from both."] }
      ],
      faqs: [
        { q: "Do all gallstones need surgery?", a: "No — silent stones can be observed with a plan. Stones causing attacks or complications do: the operation is recommended once symptoms start." },
        { q: "What makes an attack an emergency?", a: "Pain beyond 6 hours with fever, jaundice, vomiting, or inability to eat needs same-day assessment — it may signal inflammation or a duct stone." },
        { q: "Why not wait for surgery until it is convenient?", a: "Each attack risks the next stage — inflammation, duct stones, pancreatitis. Planned keyhole surgery is far gentler than emergency surgery for complications." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "Attacks have started — or a scan showed stones?",
      ctaBody: "Bring the ultrasound and the attack story: the decision is made from both. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "متى تتطلب الحصوات المرارية الجراحة — ومتى المراقبة | د. هرمان نانەکەلی",
      metaDescription: "الحصوات الصامتة مقابل المسببة للأعراض: أي النوبات والمضاعفات تجعل الجراحة القرار الصحيح، ولماذا للانتظار كلفة. د. هرمان نانەکەلی، أربيل.",
      title: "الحصوات المرارية: متى تكون الجراحة القرار الصحيح",
      dek: "ليست كل حصاة تحتاج عملية — لكن التي تسبب نوبات أو مضاعفات تحتاجها، والتوقيت أهم مما يظن معظم الناس.",
      sections: [
        { h2: "الحصوات الصامتة", paras: ["الحصوات المكتشفة عرضاً — دون أن تسبب نوبة قط — يمكن مراقبتها غالباً بإرشاد غذائي وخطة. أقلية تعلن نفسها عبر سنوات؛ وحساب الخطر يعتمد على حجم الحصاة وعدد الجدار. المراقبة خطة لا إهمال."] },
        { h2: "الحصوات التي تُستأصل", paras: ["المغص الصفراوي — ألم يُثار بالوجبات يستمر ساعات — يعني انسداد المرارة، وكل نوبة ترفع خطر المرحلة التالية: التهاب المرارة، حصوات تدخل القنوات الصفراوية، التهاب البنكرياس، أو اليرقان. بمجرد بدء الأعراض، تُوصى الجراحة بدل الانتظار لحدوث مضاعفة: الإزالة بالمناظير روتينية، والجراحة الطارئة أصعب من المخططة."] },
        { h2: "لماذا التوقيت مهم", paras: ["مرض المرارة المعقّد — التهاب شديد، قيح، انثقاب، أو حصاة في القناة — يحول عملية يوم واحد إلى إقامة أطول بخطر أكثر. الوقت المناسب للجراحة هو النافذة الاختيارية بعد أول نمط واضح من النوبات. أحضر الموجات فوق الصوتية وتاريخ النوبات للزيارة — القرار يُتخذ من كليهما."] }
      ],
      faqs: [
        { q: "هل كل الحصوات المرارية تحتاج جراحة؟", a: "لا — الحصوات الصامتة يمكن مراقبتها بخطة. التي تسبب نوبات أو مضاعفات تحتاجها: تُوصى الجراحة بمجرد بدء الأعراض." },
        { q: "ما الذي يجعل النوبة حالة طارئة؟", a: "ألم يتجاوز ٦ ساعات مع حمى أو يرقان أو تقيؤ أو عدم القدرة على الأكل يحتاج تقييماً في اليوم نفسه — قد يشير إلى التهاب أو حصاة في القناة." },
        { q: "لماذا لا ننتظر الجراحة حتى يناسب الوقت؟", a: "كل نوبة تعرّض للمرحلة التالية — التهاب، حصوات القنوات، التهاب البنكرياس. الجراحة المخططة بالمناظير ألطف بكثير من الطارئة للمضاعفات." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "النوبات بدأت — أو الأشعة أظهرت حصوات؟",
      ctaBody: "أحضر الموجات فوق الصوتية وقصة النوبات: القرار يُتخذ من كليهما. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "کەی بەردەکانی زەرداب پێویستیان بە نەشتەرگەرییە — و کەی سەیرکردن | د. هەرمان نانەکەلی",
      metaDescription: "بەردی بێ نیشانە بەرامبەر ئەو بەردانەی نیشانە دروست دەکەن: کوو هێرش و کێشەکان نەشتەرگەرییەکە دەکەن بە بڕیاری راست، و بۆچی چاوەڕێکردن نرخی هەیە. د. هەرمان نانەکەلی، هەولێر.",
      title: "بەردەکانی زەرداب: کەی نەشتەرگەرییەکە بڕیاری راستە",
      dek: "نە هەموو بەردێک پێویستی بە نەشتەرگەرییە — بەڵام ئەو بەردانەی هێرش یان کێشە دروست دەکەن پێویستیان پێیەتی، و کات گرنگترە لەوەی زۆربەی خەڵک بیری دەکەن.",
      sections: [
        { h2: "بەردی بێ نیشانە", paras: ["بەردەکانی بە تێپەڕبوون دۆزرایەوە — هەرگیز هێرشێک نەبوونەتەوە — دەکرێن بە رێنمایی خواردن و پلانێک سەیر بکرێن. کەمێک لە ماوەی ساڵاندا خۆیان دەردەکات؛ ژماردنی مەترسی بەپێی قەبارە و ژمارەی بەردەکان و دیواری تورەگەی زەرداوە. سەیرکردن پلانە، نەک لەبەرچوون."] },
        { h2: "ئەو بەردانەی نەشتەرگەری دەکەن", paras: ["ژانی زەردابی — ژانێک کە بە خواردن دەستپێدەکات و چەند کاتژمێرییە — یعنی تورەگەی زەرداو داخراوە، و هەر هێرشێک مەترسی بازنەی داهاتوو زیاد دەکات: هەوکردنی تورەگەی زەرداو، بەردەکان چوونە ناو رێگای زەرداب، هەوکردنی پێستک، یان زەردەبوون. هەرکاتێک نیشانەکان دەستپێکرد، نەشتەرگەری پێشنیار دەکرێت لە جیاتی چاوەڕێکردن بۆ کێشەیەک: لابردنی کلیلچی رۆتینە، و نەشتەرگەری داروخانەیی سەختترە لە نەشتەرگەری پلانکراو."] },
        { h2: "بۆچی کات گرنگە", paras: ["نەخۆشی پێچەوانەی تورەگەی زەرداو — هەوکردنی توند، پیکردنەوە، برینکردنەوە، یان بەردێک لە رێگادا — نەشتەرگەرییەکی هەمان رۆژ دەکاتەوە مایەوەیەکی درێژتر بە مەترسییەکی زیاتر. کاتی گونجاو بۆ نەشتەرگەری پەنجەرەی هەڵبژێردراوە دوای یەکەم شێوازی روونی هێرشەکانە. سۆنارەکەت و مێژووی هێرشەکان بهێنە بۆ سەردانەکە — بڕیارەکە لە هەردووکەوە دەکرێت."] }
      ],
      faqs: [
        { q: "ئایا هەموو بەردەکانی زەرداب پێویستیان بە نەشتەرگەرییە؟", a: "نەخێر — بەردی بێ نیشانە دەکرێت بە پلانێک سەیر بکرێت. ئەو بەردانەی هێرش یان کێشە دروست دەکەن پێویستیان پێیەتی: نەشتەرگەری پێشنیار دەکرێت هەرکاتێک نیشانەکان دەستپێکرد." },
        { q: "چی هێرشەکە دەکاتە داروخانەیی؟", a: "ژانی زیاتر لە ٦ کاتژمێر لەگەڵ تا یان زەردەبوون یان رشانەوە یان نەتوانینی خواردن پێویستی بە هەڵسەنگاندنی هەمان رۆژە — لەوانەیە ئاماژە بۆ هەوکردن یان بەردێک لە رێگادا بێت." },
        { q: "بۆچی نەچاوەڕێین بۆ نەشتەرگەری تا کات گونجاو بێت؟", a: "هەر هێرشێک مەترسی بازنەی داهاتوو هەیە — هەوکردن، بەردی رێگاکان، هەوکردنی پێستک. نەشتەرگەری پلانکراوی کلیلچی زۆر نەرمترە لە داروخانەیی بۆ کێشەکان." }
      ],
      guideLinks: ["gallbladder"],
      ctaTitle: "هێرشەکان دەستپێکردوون — یان سۆنار بەرد نیشانداوە؟",
      ctaBody: "سۆنارەکەت و چیرۆکی هێرشەکان بهێنە: بڕیارەکە لە هەردووکەوە دەکرێت. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "anti-reflux-surgery-when-its-time",
    service: "gi",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Anti-Reflux Surgery — When Medicines Are Not Enough | Dr. Harman Nanekeli",
      metaDescription: "Heartburn controlled by daily pills, breakthrough symptoms, or a hiatal hernia: when fundoplication surgery is the right next step. Dr. Harman Nanekeli, Erbil.",
      title: "Anti-Reflux Surgery: When It Is Time",
      dek: "Reflux treatment is a ladder: lifestyle, medicines, then surgery for the right candidate — and surgery treats the mechanism, not just the acid.",
      sections: [
        { h2: "When the ladder reaches surgery", paras: ["Surgery is considered when symptoms break through despite proper medication, when you need pills for years and want free of them, when a hiatal hernia is large or complicating, or when regurgitation dominates. Reflux that persists for years untreated can change the esophageal lining — another reason to reassess rather than silently endure."] },
        { h2: "What the operation does", paras: ["Fundoplication — wrapping the upper stomach around the lower esophagus — restores the barrier that keeps acid down; the hiatal hernia, when present, is repaired at the same operation. It is done by keyhole surgery (laparoscopic — by keyhole technique), usually as a short admission. The goal is honest: fewer symptoms and less dependence on pills, not an unrealistic promise of never having heartburn again."] },
        { h2: "Afterwards", paras: ["Early weeks follow a staged diet — soft foods, small bites, slow eating — while the wrap settles; most people return to normal meals within weeks to a few months. Follow-up includes reassessment of the esophagus where the disease was long-standing. Bring your medication history and any endoscopy reports to the visit: the decision is made from both."] }
      ],
      faqs: [
        { q: "Will surgery stop my pills forever?", a: "Most patients come off or greatly reduce daily medication — the goal is fewer symptoms and less dependence, stated honestly rather than as a guarantee." },
        { q: "Is the operation keyhole or open?", a: "Usually keyhole — laparoscopic surgery (by keyhole technique). Open surgery (by the open method) is reserved for situations where it is safer." },
        { q: "When is reflux an emergency?", a: "Chest pain must always be assessed for heart causes first; and severe pain with vomiting, inability to swallow liquids, or black stools needs same-day review." }
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "Years of pills — is there another way?",
      ctaBody: "An honest assessment of whether you are a surgery candidate, from your medication history and reports. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "جراحة ارتجاع المريء — متى لا تكفي الأدوية | د. هرمان نانەکەلی",
      metaDescription: "حرقة معدة تُسيطر عليها أدوية يومية، أو أعراض اختراقية، أو فتق حجابي: متى تكون جراحة التفاف المعدة الخطوة التالية الصحيحة. د. هرمان نانەکەلی، أربيل.",
      title: "جراحة ارتجاع المريء: متى يحين وقتها",
      dek: "علاج الارتجاع سلم: نمط حياة، أدوية، ثم جراحة للمرشح المناسب — والجراحة تعالج الآلية لا الحمض فقط.",
      sections: [
        { h2: "متى يصل السلم إلى الجراحة", paras: ["تُؤخذ الجراحة بعين الاعتبار عندما تخترق الأعراض الأدوية الصحيحة، أو عندما تحتاج أقراصاً لسنوات وتريد التخلص منها، أو عندما يكون الفتق الحجابي كبيراً أو مصحوباً بمضاعفات، أو عندما يهيمن الارتجاع. الارتجاع الذي ي продолжа لسنوات دون علاج قد يغير بطانة المريء — سبب آخر لإعادة التقييم بدل التحمل الصامت."] },
        { h2: "ماذا تفعل العملية", paras: ["التفاف المعدة — لف الجزء العلوي من المعدة حول أسفل المريء — يعيد الحاجز الذي يمنع الحمض من الصعود؛ ويُرمَّم الفتق الحجابي إن وُجد في العملية نفسها. تتم بالجراحة بالمناظير (جراحة بالمنظار — بالتقنية المفتاحية)، عادةً بإقامة قصيرة. الهدف صادق: أعراض أقل واعتماد أقل على الأقراص، لا وعداً غير واقعي بعدم حدوث حرقة أبداً."] },
        { h2: "بعدها", paras: ["الأسابيع الأولى تتبع نظاماً متدرجاً — أطعمة طرية، لقم صغيرة، أكل بطيء — بينما يستقر اللفاف؛ معظم الناس يعودون لوجبات طبيعية خلال أسابيع إلى بضعة أشهر. المتابعة تشمل إعادة تقييم المريء حيث كان المرض مزمناً. أحضر تاريخ أدويتك وأي تقارير منظار للزيارة: القرار يُتخذ من كليهما."] }
      ],
      faqs: [
        { q: "هل الجراحة توقف أقراصي للأبد؟", a: "معظم المرضى يتوقفون عن الدواء اليومي أو يقللونه كثيراً — الهدف أعراض أقل واعتماد أقل، بصراحة لا كضمان." },
        { q: "هل العملية بالمناظير أم مفتوحة؟", a: "عادةً بالمناظير — جراحة بالمنظار (بالتقنية المفتاحية). الجراحة المفتوحة (بالطريقة المفتوحة) تُحجز للحالات التي تكون فيها أكثر أماناً." },
        { q: "متى يكون الارتجاع حالة طارئة؟", a: "ألم الصدر يجب تقييمه لأسباب القلب أولاً دائماً؛ والألم الشديد مع التقيؤ أو عدم القدرة على بلع السوائل أو البراز الأسود يحتاج مراجعة في اليوم نفسه." }
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "سنوات من الأقراص — هل هناك طريق آخر؟",
      ctaBody: "تقييم صادق لترشحك للجراحة، من تاريخ أدويتك وتقاريرك. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "نەشتەرگەری بەرامبەر گەڕانەوەی ترشەلۆکی گەدە — کەی کاتی دێت | د. هەرمان نانەکەلی",
      metaDescription: "سوزسوزی سنگ کە بە داری رۆژانە رێک دەخرێتەوە، نیشانەی تێپەڕبوون، یان فتقی ناوپەنچک: کەی نەشتەرگەری پەیچاندنی ناوی گەدە هەنگاوی داهاتووی راستە. د. هەرمان نانەکەلی، هەولێر.",
      title: "نەشتەرگەری بەرامبەر گەڕانەوەی ترشەلۆکی گەدە: کەی کاتی دێت",
      dek: "چارەسەری گەڕانەوەی ترشەلۆکی پلەیەکە: ژیانی ئاسایی، دەرمان، پاشان نەشتەرگەری بۆ کەسی گونجاو — و نەشتەرگەرییەکە ئامرازەکە چارەسەر دەکات، نەک تەنها ترشەکە.",
      sections: [
        { h2: "کەی پلەیەکە گەیشتنە نەشتەرگەری", paras: ["نەشتەرگەری بیر دەکرێتەوە کاتێک نیشانەکان لە تێپەڕی دەرمانی راستەقینەدا دەکەون، کاتێک پێویستت بە تابلێت بۆ ساڵانە و دەتەوێت لێان بڕۆیت، کاتێک فتقی ناوپەنچک (فتقی دەرچەوانەی گەدە) گەورەیە یان کێشەی لەگەڵدایە، یان کاتێک گەڕانەوەکە خۆی دەبەزێنێت. گەڕانەوەی ترشەلۆکی کە بۆ ساڵانە بێ چارەسەر بەردەوام دەبێت دەتوانێت پۆشاکی سەرەکی گەدە بگۆڕێت — هۆکارێکی تر بۆ هەڵسەنگاندنەوەی نەک ئارامی بێدەنگ."] },
        { h2: "کارەکە چی دەکات", paras: ["پەیچاندنی ناوی گەدە — پێچاندنەوەی سەرەوەی گەدە دەوروبەری خوارەوەی سەرەکی — پاراستنی ئەو بەرگە دەگەڕێنێتەوە کە ترشەکە دەداتە خوارەوە؛ و فتقی ناوپەنچک کاتێک هەبێت لە هەمان کاردا چاک دەکرێتەوە. بە نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) ئەنجام دەدرێت، زۆرجار بە مایەوەیەکی کورت. ئامانجەکە راستە: نیشانەی کەمتر و دابەندی کەمتر بەسەر تابلێت — نە بەڵێنێکی نەگونجاوی هەرگیز سوزسوزی سنگ نەبوونەوە."] },
        { h2: "دوای ئەوەی", paras: ["هەفتە یەکەمەکان شوێنی خواردنی بە هێواشی دەکەون — خواردنی نەرم، لقە بچووک، خواردنی هێواش — تا پێچاندنەوەکە دانیشێت؛ زۆربەی خەڵک لە ماوەی چەند هەفتەیەوە تا چەند مانگێکدا بە خواردنی ئاسایی دەگەڕێنەوە. شوێنکەوتنەکە هەڵسەنگاندنەوەی سەرەکی لەخۆدەگرێت کاتێک نەخۆشییەکە درێژخایەن بووە. مێژووی دەرمانەکانت و هەر راپۆرتی ئیندۆسکۆپێک بهێنە بۆ سەردانەکە: بڕیارەکە لە هەردووکەوە دەکرێت."] }
      ],
      faqs: [
        { q: "ئایا نەشتەرگەرییەکە تابلێتەکانم بۆ هەمیشە بوەستێنێت؟", a: "زۆربەی نەخۆشان لە دەرمانی رۆژانەوە دەوەستن یان زۆر کەمی دەکەن — ئامانجەکە نیشانەی کەمتر و دابەندی کەمترە، بە راستی نەک بە بەڵێن." },
        { q: "ئایا کارەکە نەشتەرگەری بە نازوورە یان بە شێوازی کرانەوە؟", a: "زۆرجار بە نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین). نەشتەرگەری بە شێوازی کرانەوە بۆ دۆخەکان دەمێنێتەوە کە تیایدا سەلامەتتر بێت." },
        { q: "کەی گەڕانەوەی ترشەلۆکی داروخانەییە؟", a: "ژانی سنگ دەبێت یەکەم بۆ هۆکارەکانی دڵ بپچڕێتەوە؛ و ژانی توند لەگەڵ رشانەوە یان نەتوانینی خواردنەوەی سووک یان پیسایی رەش پێویستی بە سەردانی هەمان رۆژە." }
      ],
      guideLinks: ["hiatal-hernia"],
      ctaTitle: "ساڵانی تابلێت — رێگایەکی تر هەیە؟",
      ctaBody: "هەڵسەنگاندنێکی راست بۆ ئەوەی بەشداری نەشتەرگەری بیت، لە مێژووی دەرمانەکانت و راپۆرتەکانتەوە. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "thyroid-nodules-and-when-to-worry",
    service: "thyroid",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Thyroid Nodules — Common, Usually Benign | Dr. Harman Nanekeli",
      metaDescription: "A thyroid nodule found on scan: why most are harmless, how ultrasound and needle biopsy decide, and when surgery is advised. Dr. Harman Nanekeli, Erbil.",
      title: "Thyroid Nodules: Common, Usually Benign, Worth Checking",
      dek: "Half of adults carry a thyroid nodule by later decades — the vast majority never matter. The check is simple, and it is the check that brings peace.",
      sections: [
        { h2: "Why most nodules are fine", paras: ["Nodules are common and cancer is uncommon: only a small minority of nodules turn out malignant, and even most of those are of the indolent, treatable kind. Age, family history, radiation exposure, and a rapid change in size shift the probability — not the mere existence of a nodule."] },
        { h2: "How the check works", paras: ["Ultrasound reads the nodule's features — composition, edges, calcifications, blood flow — and sets whether it needs a needle biopsy: a fine needle takes cells for reading, a minute of discomfort for a real answer. Size alone rarely decides; the ultrasound pattern does. The nodule on the thyroid gland is thus sorted into reassure, follow, or sample."] },
        { h2: "When surgery is advised", paras: ["Surgery is advised when biopsy shows suspicion or malignancy, when the nodule compresses the windpipe or esophagus, when it overproduces hormone, or when you simply cannot live with the uncertainty. Thyroid surgery is precise work — the parathyroids beside the thyroid gland and the voice nerve are protected at every step. Bring previous scans and reports: the trend is as important as today's image."] }
      ],
      faqs: [
        { q: "Does a thyroid nodule mean cancer?", a: "No — most nodules are benign and only a small minority are malignant, most of those indolent and treatable. The ultrasound and, if needed, the needle biopsy sort them." },
        { q: "Does every nodule need a needle biopsy?", a: "No — ultrasound decides which nodules need sampling. Many are simply followed with a repeat scan on schedule." },
        { q: "When is surgery the right call?", a: "Suspicious or malignant biopsy, compression symptoms, hormone overproduction, or persistent uncertainty — each decided individually with you." }
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "A nodule on your scan?",
      ctaBody: "Ultrasound reading and, when needed, needle biopsy — with a clear answer at the end. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "عقيدات الغدة الدرقية — شائعة وحميدة غالباً | د. هرمان نانەکەلی",
      metaDescription: "عقدة درقية اكتشفت في الأشعة: لماذا معظمها غير ضار، وكيف يحسم الموجات والخزعة، ومتى تُنصح الجراحة. د. هرمان نانەکەلی، أربيل.",
      title: "عقيدات الغدة الدرقية: شائعة، حميدة غالباً، تستحق الفحص",
      dek: "نصف البالغين يحملون عقدة درقية في العقود المتأخرة — الغالبية العظمى لا تهم أبداً. الفحص بسيط، وهو الفحص الذي يجلب الطمأنينة.",
      sections: [
        { h2: "لماذا معظم العقد بخير", paras: ["العقيدات شائعة والسرطان نادر: أقلية صغيرة فقط تتحول إلى خبيثة، ومعظم تلك أيضاً من النوع الهادئ القابل للعلاج. العمر والتاريخ العائلي والتعرض للإشعاع والتغير السريع في الحجم يغيرون الاحتمال — لا مجرد وجود عقدة."] },
        { h2: "كيف يعمل الفحص", paras: ["الموجات فوق الصوتية تقرأ ملامح العقدة — التركيب، الحواف، التكلسات، تدفق الدم — وتحدد هل تحتاج خزعة بالإبرة: إبرة دقيقة تأخذ خلايا للقراءة، دقيقة من الانزعاج مقابل إجابة حقيقية. الحجم وحده نادراً ما يقرر؛ نمط الموجات هو ما يقرر. العقدة على الغدة الدرقية تُصنَّف إذن إلى طمأنة أو متابعة أو أخذ عينة."] },
        { h2: "متى تُنصح الجراحة", paras: ["تُنصح الجراحة عندما تظهر الخزعة اشتباهاً أو خباثة، أو عندما تضغط العقدة القصبة أو المريء، أو تفرز هرموناً بزيادة، أو عندما لا تتحملين عدم اليقين ببساطة. جراحة الدرقية عمل دقيق — الغدد الجار درقية بجوار الغدة الدرقية والعصب الصوتي يُحمون في كل خطوة. أحضر الأشعة والتقارير السابقة: الاتجاه لا يقل أهمية عن صورة اليوم."] }
      ],
      faqs: [
        { q: "هل عقدة الدرقية تعني سرطاناً؟", a: "لا — معظم العقد حميدة وأقلية صغيرة فقط خبيثة، ومعظم تلك هادئة وقابلة للعلاج. الموجات والخزعة عند الحاجة تصنفها." },
        { q: "هل كل عقدة تحتاج خزعة بالإبرة؟", a: "لا — الموجات فوق الصوتية تقرر أي العقد تحتاج عينة. كثير منها يُتابَع ببساطة بأشعة مجدولة." },
        { q: "متى تكون الجراحة القرار الصحيح؟", a: "خزعة مشبوهة أو خبيثة، أعراض ضغط، إفراز هرموني زائد، أو عدم يقين مستمر — كل واحدة تُقرر فردياً معك." }
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "عقدة في أشعتك؟",
      ctaBody: "قراءة الموجات فوق الصوتية وعند الحاجة خزعة بالإبرة — بإجابة واضحة في النهاية. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "گرێی رژێنی دەرەقی — باوە، زۆرجار کەلێنە | د. هەرمان نانەکەلی",
      metaDescription: "گرێیەکی رژێنی دەرەقی لە سۆناردا دۆزرایەوە: بۆچی زۆربەیان زیانگەڕن، چۆن سۆنار و تیشک وەرگرتن بە ئیغەیەکی باریک بڕیار دەدەن، و کەی نەشتەرگەری پێشنیار دەکرێت. د. هەرمان نانەکەلی، هەولێر.",
      title: "گرێی رژێنی دەرەقی: باوە، زۆرجار کەلێنە، شایستەی پشکنینە",
      dek: "نیوەی گەورەسان لە تەمەنی دواییدا گرێیەکی رژێنی دەرەقیان هەیە — زۆربەی گەورە هەرگیز ناگونجێن. پشکنینەکە ئاساییە، و ئەو پشکنینەیە کە ئارامی دەهێنێت.",
      sections: [
        { h2: "بۆچی زۆربەی گرێکان چاکن", paras: ["گرێکان باون و شێرپەنجە کەمن: تەنها کەمێکی گرێکان دەبنە شێرپەنجە، و زۆربەی ئەوانیش لە جۆری هێواش و چارەسەرکراون. تەمەن، مێژووی خێزانە، بەرکەوتن بە تیشک، و گۆڕانی خێرای قەبارە ئەمکان دەگۆڕن — نەک تەنها هەبوونی گرێیەک لەسەر رژێنی دەرەقی."] },
        { h2: "پشکنینەکە چۆن کاردەکات", paras: ["سۆنار تایبەتمەندییەکانی گرێکە دەخوێنێتەوە — پێکهاتە، لێوارەکان، دەرخستنی کالسیۆم، خوێنڕۆشتن — و دیاری دەکات ئایا پێویستی بە تیشک وەرگرتن بە ئیغەیەکی باریکە: ئیغەیەکی باریک خۆنە دەگرێت بۆ خوێندنەوە، بە یەک خولەکی ناڕەحەتی بۆ وەڵامێکی راستەقینە. قەبارە بە تەنها کەم جار دەکات بڕیار؛ شێوازی سۆنارەکەیە کە دەکات. گرێیەکی رژێنی دەرەقی لەسەر رژێنەکە بەم شێوازە دادەبەزێتە سێ: ئارام، شوێنکەوتن، یان وەرگرتنی نموونە."] },
        { h2: "کەی نەشتەرگەری پێشنیار دەکرێت", paras: ["نەشتەرگەری پێشنیار دەکرێت کاتێک تیشک وەرگرتن گومان یان شێرپەنجە نیشان بدات، کاتێک گرێکە بۆری هەناسە یان سەرەکی دەفشارێت، کاتێک زیاتر لە پێوەندی هۆرمۆن دروست دەکات، یان کاتێک بە سادەیی ناتوانیت لەگەڵ نەدڵنیایییەکە ژیان بەجێ بەریت. نەشتەرگەری رژێنی دەرەقی کاری وردە — رژێنەکانی رێکخەری کالسیۆم (رژێنەکانی تەنیشت رژێنی دەرەقی) لەتی رژێنی دەرەقی و عەصبی دەنگ لە هەر هەنگاوێکدا پاراستراون. وێنە و راپۆرتە کۆنەکانت بهێنە: ئاراستەکە وەک ئێستا وێنەکە گرنگە."] }
      ],
      faqs: [
        { q: "ئایا گرێی رژێنی دەرەقی واتای شێرپەنجەیە؟", a: "نەخێر — زۆربەی گرێکان کەلێنن و تەنها کەمێک خۆنن، و زۆربەی ئەوانیش هێواش و چارەسەرکراون. سۆنار و، ئەگەر پێویست بوو، تیشک وەرگرتنەکەیان دادەبەزێتەوە." },
        { q: "ئایا هەموو گرێیەک پێویستی بە تیشک وەرگرتن بە ئیغەیەکی باریکە؟", a: "نەخێر — سۆنار دەبڕێت کوو گرێکان پێویستیان بە نموونەیە. زۆریان تەنها بە سۆنارێکی دووبارەی پلانکراو شوێن دەکرێن." },
        { q: "کەی نەشتەرگەرییەکە بڕیاری راستە؟", a: "تیشکی گومانلێکراو یان خۆن، نیشانەکانی فشارکردن، دروستکردنی زیادی هۆرمۆن، یان نەدڵنیاییی بەردەوام — هەریەک بە تەنها لەگەڵ تۆ دەکرێت." }
      ],
      guideLinks: ["thyroid"],
      ctaTitle: "گرێیەک لە سۆنارەکەتدا؟",
      ctaBody: "خوێندنەوەی سۆنار و، کاتێک پێویست بوو، تیشک وەرگرتن بە ئیغەیەکی باریک — لەگەڵ وەڵامێکی روون لە کۆتاییدا. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
  {
    slug: "preparing-for-your-surgery",
    service: "laparoscopy",
    publishedOn: "2026-12-15",
    en: {
      metaTitle: "Preparing for Surgery — A Simple Checklist | Dr. Harman Nanekeli",
      metaDescription: "Fasting rules, medicines to pause, smoking, diabetes control, and what to bring: the practical checklist before your operation. Dr. Harman Nanekeli, Erbil.",
      title: "Before Your Operation: The Practical Checklist",
      dek: "Preparation is half the outcome. Most of it is simple — and most complications of preparation are avoidable with a list.",
      sections: [
        { h2: "The week before", paras: ["Stop smoking — even a week helps healing and breathing. Control sugar tightly if diabetic; uncontrolled sugar is among the clearest risk factors for wound infection. Tell us every medicine you take: blood thinners, diabetes drugs, herbal supplements, and steroids all need a plan — never stop anything on your own. Bring a written list: take the list with you — it speaks clearly when memory does not."] },
        { h2: "The day before and the morning", paras: ["Follow the fasting instructions exactly — typically no solid food from midnight and clear liquids only until the stated hour; a full stomach can cancel or delay the operation for safety. Shower with soap, remove nail polish and jewelry, leave valuables at home. If you develop a cough, fever, or any new symptom — call; better a postponed date than an unsafe one."] },
        { h2: "What to bring and ask", paras: ["Bring your ID, medication list, previous reports and scans, and a companion for the way home. Ask the questions that matter to you — expected pain, time off work, lifting limits, driving — write them down beforehand and take the list with you. Whether your operation is planned laparoscopic (by keyhole technique) or open surgery (by the open method), the preparation serves the same goal: you arriving safe, informed, and ready."] }
      ],
      faqs: [
        { q: "Why can't I eat before surgery?", a: "Anesthesia relaxes the body's protections — a full stomach risks aspiration. The fasting window is set for your safety and is non-negotiable." },
        { q: "Do I stop my regular medicines?", a: "Some pause, some continue, and blood thinners need an individualized schedule. Bring the full list — the plan is made from it; never stop anything on your own." },
        { q: "What if I catch a cold before the date?", a: "Call — a cough or fever near the operation may mean a safer postponement. Better a new date than an unsafe operation." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "Date approaching?",
      ctaBody: "One call settles the medication plan and the fasting window. Clinic: Saturday–Wednesday 4:00–7:30 PM, CMC Private Hospital, Koya Street, Erbil.",
      disclaimer: "This article is guidance and does not replace an in-person assessment. Individual decisions are made at consultation."
    },
    ar: {
      metaTitle: "التحضير للجراحة — قائمة عملية بسيطة | د. هرمان نانەکەلی",
      metaDescription: "قواعد الصيام، الأدوية التي تتوقف، التدخين، ضبط السكر، وماذا تحضر: القائمة العملية قبل عمليتك. د. هرمان نانەکەلی، أربيل.",
      title: "قبل عمليتك: القائمة العملية",
      dek: "التحضير نصف النتيجة. معظمها بسيط — ومعظم مضاعفات التحضير يمكن تجنبها بقائمة.",
      sections: [
        { h2: "الأسبوع السابق", paras: ["توقف عن التدخين — حتى أسبوع يساعد التئام والتنفس. اضبط السكر بإحكام إن كنت مريض سكري؛ السكر غير المسيطر عليه من أوضح عوامل خطر عوى الجرح. أخبرنا بكل دواء تتناوله: مميعات الدم وأدوية السكري والمكملات العشبية والستيرويدات كلها تحتاج خطة — لا تتوقف عن أي شيء بنفسك أبداً. أحضر قائمة مكتوبة: خذ القائمة معك — تتحدث بوضوح حين لا تتحدث الذاكرة."] },
        { h2: "الصباح واليوم السابق", paras: ["اتبع تعليمات الصيام بدقة — عادةً بلا طعام صلب من منتصف الليل وسوائل صافية حتى الساعة المحددة؛ معدة ممتلئة قد تلغي أو تؤجل العملية لأسباب أمان. اغتسل بالصابون، أزل طلاء الأظافر والمجوهرات، واترك الثمينات في البيت. إن ظهرت كحة أو حمى أو أي عرض جديد — اتصل؛ موعد مؤجل خير من موعد غير آمن."] },
        { h2: "ماذا تحضر وتسأل", paras: ["أحضر الهوية وقائمة الأدوية والتقارير والأشعة السابقة ومرافقاً للطريق إلى البيت. اسأل الأسئلة المهمة لك — الألم المتوقع، الإجازة من العمل، حدود الرفع، القيادة — اكتبها مسبقاً وخذ القائمة معك. سواء كانت عمليتك بالمناظير (بالتقنية المفتاحية) أم جراحة مفتوحة (بالطريقة المفتوحة)، التحضير يخدم الهدف نفسه: وصولك آمناً ومطلعاً ومستعداً."] }
      ],
      faqs: [
        { q: "لماذا لا آكل قبل الجراحة؟", a: "التخدير يرخي حواجز الجسم — المعدة الممتلئة تعني خطر الاستنشاق. نافذة الصيام تُحدد لأمانك وهي غير قابلة للتفاوض." },
        { q: "هل أتوقف عن أدواعي المعتادة؟", a: "بعضها يتوقف وبعضها يُستمر، وميعادات الدم تحتاج جدولاً فردياً. أحضر القائمة الكاملة — الخطة تُتخذ منها؛ لا تتوقف عن شيء بنفسك أبداً." },
        { q: "ماذا لو أصبت بنزلة قبل الموعد؟", a: "اتصل — الكحة أو الحمى قرب العملية قد تعني تأجيلاً أأمن. موعد جديد خير من عملية غير آمنة." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "الموعد يقترب؟",
      ctaBody: "اتصال واحد يحسم خطة الأدوية ونافذة الصيام. العيادة: السبت–الأربعاء ٤:٠٠–٧:٣٠ مساءً، مستشفى CMC الخاص، شارع كويه، أربيل.",
      disclaimer: "هذا المقال إرشاد ولا يغني عن التقييم الشخصي. القرارات الفردية تُتخذ في الاستشارة."
    },
    ku: {
      metaTitle: "ئامادەبوون بۆ نەشتەرگەریت — لیستێکی ئاسایی | د. هەرمان نانەکەلی",
      metaDescription: "یاساکانی نەخواردن و نەخواردنەوە، دەرمانەکانی بوەستاندن، کەشتن، رێکخستنی شەکرە، و ئەوەی بهێنیت: لیستی کاری پێش نەشتەرگەرییەکەت. د. هەرمان نانەکەلی، هەولێر.",
      title: "پێش نەشتەرگەرییەکەت: لیستی کاری",
      dek: "ئامادەبوون نیوەی ئەنجامە. زۆربەی ئاساییە — و زۆربەی کێشەکانی ئامادەبوون دەکرێت لەگەڵ لیستێک بەبێ دەرچوون.",
      sections: [
        { h2: "هەفتەی پێشوو", paras: ["کەشتن بۆبە — تەنها یەک هەفتە یارمەتی چاکبوونەوە و هەناسە دەدات. ئەگەر شەکرەت هەبوو شەکرەکە بە توندی رێک بخەرەوە؛ شەکرەی وەستانە یەکێکە لە روونترین هۆکارەکانی مەترسی هەوکردنی برین. هەموو دەرمانێک کە دەیخۆیت پێمان بڵێ: داری باریککەری خوێن، دەرمانەکانی شەکرە، تەواوکەرەوە رووەکان، و ستیرۆید هەموویان پێویستیان بە پلانە — هەرگیز هیچ شتێک بە تەنها مەبەزەوە. لیستێکی نووسراو بهێنە: لیستەکەت هەلیگرە لای خۆت — کاتێک بیر ناکاتەوە روون قسە دەکات."] },
        { h2: "رۆژی پێش و بەیانییەکە", paras: ["بە وردی شوێنی رێنمایی نەخواردن و نەخواردنەوە بکەوە — بە ئاسایی هیچ خواردنی ئاسایی لە نیوەشەودا و تەنها خواردنەوەی روون تا کاتی دیاریکراو؛ سکی پڕ دەتوانێت نەشتەرگەرییەکە لاببێت یان دوا بکەوێت بۆ سەلامەتی. بە سابون خۆت بۆشێنە، رەنگی نینۆک و زێڕ لابکە، و شتی بەنرخ لە ماڵەوە بھەڵیشێنە. ئەگەر کۆکبوون، تا، یان هەر نیشانەیەکی نوێت دەرکەوت — پەیوەندی بکە؛ رۆژێکی نوێی گونجاو باشترە لە نەشتەرگەرییەکی نەسەلامەت."] },
        { h2: "چی بهێنیت و بپرسیت", paras: ["ناسنامە، لیستی دەرمانەکان، راپۆرت و وێنە کۆنەکان، و هاوکارێک بۆ رێگای ماڵەوە بهێنە. پرسیارەکانی گرنگ بۆ خۆت بپرسە — ژانی چاوەڕوانکراو، مۆری لە کار، سنوورەکانی هەڵگرتن، شۆفێری — پێشەوەیان بنووسە و لیستەکەت هەلیگرە لای خۆت. ئایا نەشتەرگەرییەکەت نەشتەرگەری بە نازوور (نەشتەرگەری بە سکبین) بێت یان نەشتەرگەری بە شێوازی کرانەوە، ئامادەبوونەکە ئەمانجی هەمان دەخاتە سەر: تۆ بە سەلامەتی، ئاگادار، و ئامادە بگەیت."] }
      ],
      faqs: [
        { q: "بۆچی پێش نەشتەرگەری ناخۆم؟", a: "بێهوشکردن پاراستنەکانی لەش دەکاتەوە — سکی پڕ واتای مەترسی پچڕاندنی ناو هەناسەیە. پەنجەرەی نەخواردن و نەخواردنەوە بۆ سەلامەتیت دیاری دەکرێت و سەرکەوتنی لێ نییە." },
        { q: "ئایا دەرمانە ئاسایییەکانم دەبەزم؟", a: "هەندێک دەوەستێن، هەندێک بەردەوام دەبن، و داری باریککەری خوێن پێویستی بە جدولێکی تایبەتی هەر کەسێکە. لیستی تەواو بهێنە — پلانەکە لێی دەکرێت؛ هەرگیز هیچ بە تەنها مەبەزەوە." },
        { q: "ئەگەر پێش رۆژەکە سەرما بکەوم چی؟", a: "پەیوەندی بکە — کۆکبوون یان تا نزیکی نەشتەرگەرییەکە لەوانەیە واتای دواخستنێکی سەلامەتتر بێت. رۆژێکی نوێ باشترە لە نەشتەرگەرییەکی نەسەلامەت." }
      ],
      guideLinks: ["laparoscopy"],
      ctaTitle: "رۆژەکە نزیک دەبێت؟",
      ctaBody: "پەیوەندییەکیەک پلانی دەرمانەکان و پەنجەرەی نەخواردن و نەخواردنەوە دادەنێتەوە. کلینیک: شەممە تا چوارشەممە، ٤:٠٠–٧:٣٠ ئێوارە، نەخۆشخانەی تایبەتی CMC، رێگای کۆیە، هەولێر.",
      disclaimer: "ئەم وتارە رێنمایییە و جێگای هەڵسەنگاندنی کەسی ناکات. بڕیاری کەسی لە کاتی چاوپێکەوتندا دەکرێت."
    }
  },
];
