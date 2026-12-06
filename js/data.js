/* =========================================================
   Bruno — GermanTutor
   German curriculum for Arabic speakers.
   Item shape: fr (German) / ar (Arabic meaning) / pr (Arabic
   pronunciation) / ex (German example) / exAr (translation).
   The field is still named "fr" internally for compatibility.
   ========================================================= */

const COURSE = [
  {
    id: "u1",
    title: "البداية",
    fr: "Erste Schritte",
    icon: "🚩",
    color: "#d92b2b",
    desc: "التحيات، المجاملات، وتقديم نفسك بثقة.",
    lessons: [
      {
        id: "u1l1",
        title: "التحيات",
        fr: "Begrüßungen",
        icon: "👋",
        desc: "قل صباح الخير، مساء الخير، وداعاً في الوقت المناسب.",
        tip: "Guten Tag نهاراً، Guten Abend بعد العصر، وGute Nacht قبل النوم فقط. مع الأصدقاء استخدم Hallo أو Tschüss.",
        items: [
          { fr: "Hallo", ar: "مرحباً / أهلاً", pr: "هالو", ex: "Hallo, wie geht's?", exAr: "مرحباً، كيف الحال؟" },
          { fr: "Guten Morgen", ar: "صباح الخير", pr: "غوتن مورغن", ex: "Guten Morgen, Frau Müller!", exAr: "صباح الخير سيدة مولر!" },
          { fr: "Guten Tag", ar: "نهارك سعيد / مرحباً", pr: "غوتن تاغ", ex: "Guten Tag, wie kann ich helfen?", exAr: "مرحباً، كيف أساعدك؟" },
          { fr: "Guten Abend", ar: "مساء الخير", pr: "غوتن آبند", ex: "Guten Abend, Herr Schmidt.", exAr: "مساء الخير سيد شميت." },
          { fr: "Gute Nacht", ar: "تصبح على خير", pr: "غوته ناخت", ex: "Gute Nacht, schlaf gut!", exAr: "تصبح على خير، نم جيداً!" },
          { fr: "Tschüss", ar: "إلى اللقاء (غير رسمي)", pr: "تشوس", ex: "Tschüss, bis morgen!", exAr: "إلى اللقاء، أراك غداً!" },
          { fr: "Auf Wiedersehen", ar: "إلى اللقاء (رسمي)", pr: "أوف فيدرزيهن", ex: "Auf Wiedersehen, Frau Weber.", exAr: "إلى اللقاء سيدة فيبر." },
          { fr: "Wie geht es dir?", ar: "كيف حالك؟", pr: "في غيت إس دير", ex: "Hallo, wie geht es dir?", exAr: "مرحباً، كيف حالك؟" },
          { fr: "Bis später", ar: "أراك لاحقاً", pr: "بيس شبيتر", ex: "Bis später, Anna!", exAr: "أراك لاحقاً يا آنا!" }
        ]
      },
      {
        id: "u1l2",
        title: "المجاملات",
        fr: "Höflichkeit",
        icon: "🙏",
        desc: "شكر، طلب، اعتذار — الكلمات التي تفتح القلوب.",
        tip: "Bitte تعني «من فضلك» و«تفضل» في نفس الوقت. Danke schön أقوى من Danke وحدها.",
        items: [
          { fr: "Bitte", ar: "من فضلك / تفضّل", pr: "بيته", ex: "Ein Wasser, bitte.", exAr: "ماء من فضلك." },
          { fr: "Danke", ar: "شكراً", pr: "دانكه", ex: "Danke für deine Hilfe.", exAr: "شكراً لمساعدتك." },
          { fr: "Danke schön", ar: "شكراً جزيلاً", pr: "دانكه شون", ex: "Danke schön, das ist nett.", exAr: "شكراً جزيلاً، هذا لطيف." },
          { fr: "Gern geschehen", ar: "على الرحب والسعة", pr: "غيرن غِشيهن", ex: "Danke! — Gern geschehen.", exAr: "شكراً! — على الرحب والسعة." },
          { fr: "Entschuldigung", ar: "عذراً / المعذرة", pr: "إنتشولديغونغ", ex: "Entschuldigung, wo ist der Bahnhof?", exAr: "عذراً، أين محطة القطار؟" },
          { fr: "Es tut mir leid", ar: "أنا آسف", pr: "إس توت مير لايت", ex: "Es tut mir leid, ich bin zu spät.", exAr: "أنا آسف، أنا متأخر." },
          { fr: "Ja", ar: "نعم", pr: "يا", ex: "Ja, das stimmt.", exAr: "نعم، هذا صحيح." },
          { fr: "Nein", ar: "لا", pr: "ناين", ex: "Nein, danke.", exAr: "لا، شكراً." },
          { fr: "Vielleicht", ar: "ربما", pr: "فيلايشت", ex: "Vielleicht morgen.", exAr: "ربما غداً." }
        ]
      },
      {
        id: "u1l3",
        title: "من أنا؟",
        fr: "Sich vorstellen",
        icon: "🪪",
        desc: "قدّم نفسك: اسمك، بلدك، وعمرك.",
        tip: "Ich heiße تعني «اسمي»، وIch bin «أنا». الألمانية لا تحتاج إلى «أنا» مرتين.",
        items: [
          { fr: "Ich heiße …", ar: "اسمي …", pr: "إش هايسه", ex: "Ich heiße Tarek.", exAr: "اسمي طارق." },
          { fr: "Wie heißt du?", ar: "ما اسمك؟", pr: "في هايست دو", ex: "Hallo! Wie heißt du?", exAr: "مرحباً! ما اسمك؟" },
          { fr: "Freut mich!", ar: "تشرفنا!", pr: "فرويت ميش", ex: "Freut mich, dich kennenzulernen.", exAr: "تشرفنا بمعرفتك." },
          { fr: "Ich komme aus …", ar: "أنا من …", pr: "إش كومه أوس", ex: "Ich komme aus Ägypten.", exAr: "أنا من مصر." },
          { fr: "Ich wohne in …", ar: "أسكن في …", pr: "إش فونه إن", ex: "Ich wohne in Berlin.", exAr: "أسكن في برلين." },
          { fr: "Ich bin Ägypter(in)", ar: "أنا مصري / مصرية", pr: "إش بين إيغيبتَر", ex: "Ich bin Ägypterin.", exAr: "أنا مصرية." },
          { fr: "Ich spreche Arabisch", ar: "أتحدث العربية", pr: "إش شبرشه أرابيش", ex: "Ich spreche Arabisch und ein bisschen Deutsch.", exAr: "أتحدث العربية وقليلاً من الألمانية." },
          { fr: "Wie alt bist du?", ar: "كم عمرك؟", pr: "في ألت بيست دو", ex: "Wie alt bist du, Lisa?", exAr: "كم عمرك يا ليزا؟" },
          { fr: "Ich lerne Deutsch", ar: "أتعلم الألمانية", pr: "إش ليرنه دويتش", ex: "Ich lerne Deutsch jeden Tag.", exAr: "أتعلم الألمانية كل يوم." }
        ]
      }
    ]
  },
  {
    id: "u2",
    title: "الأرقام والألوان",
    fr: "Zahlen und Farben",
    icon: "🔢",
    color: "#f2b705",
    desc: "الأرقام والألوان: أساس كل محادثة يومية.",
    lessons: [
      {
        id: "u2l1",
        title: "من 0 إلى 10",
        fr: "Zahlen 0–10",
        icon: "0️⃣",
        desc: "أول أحد عشر رقماً بالألمانية.",
        tip: "انطق الأرقام بصوت عالٍ كل يوم. الألمانية تكتب الأرقام ككلمة واحدة: einundzwanzig = واحد وعشرون.",
        items: [
          { fr: "null", ar: "صفر", pr: "نول", ex: "Null Grad ist kalt.", exAr: "صفر درجة بارد." },
          { fr: "eins", ar: "واحد", pr: "آينس", ex: "Eins, zwei, drei!", exAr: "واحد، اثنان، ثلاثة!" },
          { fr: "zwei", ar: "اثنان", pr: "تسفاي", ex: "Zwei Kaffee, bitte.", exAr: "قهوتان من فضلك." },
          { fr: "drei", ar: "ثلاثة", pr: "دراي", ex: "Ich habe drei Bücher.", exAr: "عندي ثلاثة كتب." },
          { fr: "vier", ar: "أربعة", pr: "فير", ex: "Der Tisch hat vier Stühle.", exAr: "الطاولة لها أربعة كراسي." },
          { fr: "fünf", ar: "خمسة", pr: "فونف", ex: "Ich habe fünf Finger.", exAr: "عندي خمسة أصابع." },
          { fr: "sechs", ar: "ستة", pr: "زكس", ex: "Sechs Uhr morgens.", exAr: "السادسة صباحاً." },
          { fr: "sieben", ar: "سبعة", pr: "زيبن", ex: "Eine Woche hat sieben Tage.", exAr: "الأسبوع سبعة أيام." },
          { fr: "acht", ar: "ثمانية", pr: "آخت", ex: "Acht Uhr abends.", exAr: "الثامنة مساءً." },
          { fr: "neun", ar: "تسعة", pr: "نوين", ex: "Neun Schüler sind hier.", exAr: "تسعة تلاميذ هنا." },
          { fr: "zehn", ar: "عشرة", pr: "تسيهن", ex: "Zehn Minuten, bitte.", exAr: "عشر دقائق من فضلك." }
        ]
      },
      {
        id: "u2l2",
        title: "من 11 إلى 20",
        fr: "Zahlen 11–20",
        icon: "1️⃣",
        desc: "أكمل العدّ حتى عشرين.",
        tip: "من 13 إلى 19 نضيف zehn: drei + zehn = dreizehn. لاحظ الاستثناءات sechzehn وsiebzehn.",
        items: [
          { fr: "elf", ar: "أحد عشر", pr: "إلف", ex: "Elf Spieler sind auf dem Platz.", exAr: "أحد عشر لاعباً في الملعب." },
          { fr: "zwölf", ar: "اثنا عشر", pr: "تسفولف", ex: "Das Jahr hat zwölf Monate.", exAr: "السنة بها اثنا عشر شهراً." },
          { fr: "dreizehn", ar: "ثلاثة عشر", pr: "درايتسيهن", ex: "Er ist dreizehn Jahre alt.", exAr: "عمره ثلاثة عشر عاماً." },
          { fr: "vierzehn", ar: "أربعة عشر", pr: "فيرتسيهن", ex: "Vierzehn Tage Ferien.", exAr: "أربعة عشر يوماً إجازة." },
          { fr: "fünfzehn", ar: "خمسة عشر", pr: "فونفتسيهن", ex: "Fünfzehn Minuten zu Fuß.", exAr: "خمسة عشر دقيقة سيراً." },
          { fr: "sechzehn", ar: "ستة عشر", pr: "زِشتسيهن", ex: "Sechzehn Schüler in der Klasse.", exAr: "ستة عشر تلميذاً في الفصل." },
          { fr: "siebzehn", ar: "سبعة عشر", pr: "زيبتسيهن", ex: "Sie ist siebzehn.", exAr: "عمرها سبعة عشر." },
          { fr: "achtzehn", ar: "ثمانية عشر", pr: "آختسيهن", ex: "Es ist achtzehn Uhr.", exAr: "الساعة الثامنة عشرة." },
          { fr: "neunzehn", ar: "تسعة عشر", pr: "نوينتسيهن", ex: "Neunzehn Euro, bitte.", exAr: "تسعة عشر يورو من فضلك." },
          { fr: "zwanzig", ar: "عشرون", pr: "تسفانتسيش", ex: "Zwanzig Minuten Pause.", exAr: "عشرون دقيقة استراحة." }
        ]
      },
      {
        id: "u2l3",
        title: "العشرات",
        fr: "Zehner",
        icon: "💯",
        desc: "من 30 إلى 100 مع النهايات الصحيحة.",
        tip: "معظم العشرات تنتهي بـ -zig، لكن dreißig تنتهي بـ -ßig. لا تخلط بينهما!",
        items: [
          { fr: "dreißig", ar: "ثلاثون", pr: "درايسيش", ex: "Der Kurs kostet dreißig Euro.", exAr: "الدورة تكلف ثلاثين يورو." },
          { fr: "vierzig", ar: "أربعون", pr: "فيرتسيش", ex: "Vierzig Personen sind da.", exAr: "أربعون شخصاً هنا." },
          { fr: "fünfzig", ar: "خمسون", pr: "فونفتسيش", ex: "Fünfzig Prozent sind genug.", exAr: "خمسون بالمئة كافية." },
          { fr: "sechzig", ar: "ستون", pr: "زِشتسيش", ex: "Sechzig Minuten sind eine Stunde.", exAr: "ستون دقيقة هي ساعة." },
          { fr: "siebzig", ar: "سبعون", pr: "زيبتسيش", ex: "Mein Opa ist siebzig.", exAr: "جدي عمره سبعون." },
          { fr: "achtzig", ar: "ثمانون", pr: "آختسيش", ex: "Achtzig Euro, bitte.", exAr: "ثمانون يورو من فضلك." },
          { fr: "neunzig", ar: "تسعون", pr: "نوينتسيش", ex: "Neunzig Minuten dauert der Film.", exAr: "الفيلم مدته تسعون دقيقة." },
          { fr: "hundert", ar: "مئة", pr: "هوندرت", ex: "Hundert Prozent!", exAr: "مئة بالمئة!" }
        ]
      },
      {
        id: "u2l4",
        title: "الألوان",
        fr: "Farben",
        icon: "🎨",
        desc: "الألوان الأساسية مع جمل بسيطة.",
        tip: "الصفة تأتي قبل الاسم: der rote Apfel. لكن بعد sein تبقى بسيطة: Der Apfel ist rot.",
        items: [
          { fr: "rot", ar: "أحمر", pr: "روت", ex: "Die Rose ist rot.", exAr: "الوردة حمراء." },
          { fr: "blau", ar: "أزرق", pr: "بلاو", ex: "Der Himmel ist blau.", exAr: "السماء زرقاء." },
          { fr: "grün", ar: "أخضر", pr: "غرون", ex: "Der Baum ist grün.", exAr: "الشجرة خضراء." },
          { fr: "gelb", ar: "أصفر", pr: "غيلب", ex: "Die Sonne ist gelb.", exAr: "الشمس صفراء." },
          { fr: "schwarz", ar: "أسود", pr: "شفارتس", ex: "Die Katze ist schwarz.", exAr: "القطة سوداء." },
          { fr: "weiß", ar: "أبيض", pr: "فايس", ex: "Die Milch ist weiß.", exAr: "الحليب أبيض." },
          { fr: "orange", ar: "برتقالي", pr: "أورانجه", ex: "Die Blume ist orange.", exAr: "الزهرة برتقالية." },
          { fr: "rosa", ar: "وردي", pr: "روزا", ex: "Der Kuchen ist rosa.", exAr: "الكيك وردي." },
          { fr: "lila", ar: "بنفسجي", pr: "ليلا", ex: "Das Buch ist lila.", exAr: "الكتاب بنفسجي." },
          { fr: "braun", ar: "بني", pr: "براون", ex: "Der Tisch ist braun.", exAr: "الطاولة بنية." }
        ]
      }
    ]
  },
  {
    id: "u3",
    title: "العائلة والأصدقاء",
    fr: "Familie und Freunde",
    icon: "👨‍👩‍👧",
    color: "#e36a92",
    desc: "تحدث عن عائلتك وأصدقائك.",
    lessons: [
      {
        id: "u3l1",
        title: "أفراد العائلة",
        fr: "Die Familie",
        icon: "👪",
        desc: "الأم، الأب، الأخ، الأخت…",
        tip: "كل اسم ألماني له أداة: der للمذكر، die للمؤنث، das للمحايد. تعلّم الاسم مع أداته من البداية.",
        items: [
          { fr: "die Mutter", ar: "الأم", pr: "دي موتر", ex: "Meine Mutter ist lieb.", exAr: "أمي طيبة." },
          { fr: "der Vater", ar: "الأب", pr: "دير فاتر", ex: "Mein Vater arbeitet.", exAr: "أبي يعمل." },
          { fr: "der Bruder", ar: "الأخ", pr: "دير برودر", ex: "Ich habe einen Bruder.", exAr: "عندي أخ." },
          { fr: "die Schwester", ar: "الأخت", pr: "دي شفيستر", ex: "Meine Schwester ist klein.", exAr: "أختي صغيرة." },
          { fr: "der Sohn", ar: "الابن", pr: "دير زون", ex: "Ihr Sohn ist groß.", exAr: "ابنهم كبير." },
          { fr: "die Tochter", ar: "الابنة", pr: "دي توختر", ex: "Die Tochter spielt im Garten.", exAr: "الابنة تلعب في الحديقة." },
          { fr: "die Eltern", ar: "الوالدان", pr: "دي إلترن", ex: "Meine Eltern wohnen in Kairo.", exAr: "والداي يسكنان في القاهرة." },
          { fr: "die Familie", ar: "العائلة", pr: "دي فاميليه", ex: "Meine Familie ist groß.", exAr: "عائلتي كبيرة." }
        ]
      },
      {
        id: "u3l2",
        title: "الأقارب والأصدقاء",
        fr: "Verwandte und Freunde",
        icon: "🤝",
        desc: "الجد والجدة والأعمام والأصدقاء.",
        tip: "der Freund يمكن أن يعني «الصديق» أو «الحبيب» حسب السياق. للتوضيح قل mein bester Freund.",
        items: [
          { fr: "der Großvater", ar: "الجد", pr: "دير غروسفاتر", ex: "Mein Großvater ist weise.", exAr: "جدي حكيم." },
          { fr: "die Großmutter", ar: "الجدة", pr: "دي غروسموتر", ex: "Meine Großmutter backt Kuchen.", exAr: "جدتي تخبز الكيك." },
          { fr: "der Onkel", ar: "العم / الخال", pr: "دير أونكل", ex: "Mein Onkel ist Arzt.", exAr: "عمي طبيب." },
          { fr: "die Tante", ar: "العمة / الخالة", pr: "دي تانته", ex: "Meine Tante ist sehr nett.", exAr: "خالتي لطيفة جداً." },
          { fr: "der Cousin", ar: "ابن العم / ابن الخال", pr: "دير كوزان", ex: "Mein Cousin ist mein Freund.", exAr: "ابن عمي صديقي." },
          { fr: "die Cousine", ar: "ابنة العم / ابنة الخال", pr: "دي كوزينه", ex: "Meine Cousine wohnt in Wien.", exAr: "ابنة عمي تسكن في فيينا." },
          { fr: "der Freund", ar: "الصديق", pr: "دير فرويند", ex: "Mein Freund spricht Deutsch.", exAr: "صديقي يتحدث الألمانية." },
          { fr: "die Freundin", ar: "الصديقة", pr: "دي فرويندين", ex: "Meine Freundin ist Deutsche.", exAr: "صديقتي ألمانية." }
        ]
      }
    ]
  },
  {
    id: "u4",
    title: "الطعام والشراب",
    fr: "Essen und Trinken",
    icon: "🥨",
    color: "#e8792b",
    desc: "من المقهى إلى المائدة: كلمات الأكل والشرب.",
    lessons: [
      {
        id: "u4l1",
        title: "في المقهى",
        fr: "Im Café",
        icon: "☕",
        desc: "اطلب قهوة وبريتزل مثل أهل برلين.",
        tip: "في المقهى قل: Ich möchte … , bitte. وللحساب: Die Rechnung, bitte!",
        items: [
          { fr: "der Kaffee", ar: "القهوة", pr: "دير كافيه", ex: "Einen Kaffee, bitte.", exAr: "قهوة من فضلك." },
          { fr: "der Tee", ar: "الشاي", pr: "دير تيه", ex: "Ich trinke gern Tee.", exAr: "أحب شرب الشاي." },
          { fr: "das Wasser", ar: "الماء", pr: "داس فاسر", ex: "Ein Glas Wasser, bitte.", exAr: "كوب ماء من فضلك." },
          { fr: "die Milch", ar: "الحليب", pr: "دي ميلش", ex: "Kaffee mit Milch, bitte.", exAr: "قهوة بالحليب من فضلك." },
          { fr: "der Zucker", ar: "السكر", pr: "دير تسوكر", ex: "Ohne Zucker, danke.", exAr: "بدون سكر، شكراً." },
          { fr: "das Brot", ar: "الخبز", pr: "داس بروت", ex: "Das Brot ist frisch.", exAr: "الخبز طازج." },
          { fr: "die Brezel", ar: "البريتزل", pr: "دي بريتزل", ex: "Eine Brezel mit Butter.", exAr: "بريتزل بالزبدة." },
          { fr: "die Speisekarte", ar: "قائمة الطعام", pr: "دي شبايزه كارته", ex: "Die Speisekarte, bitte.", exAr: "قائمة الطعام من فضلك." },
          { fr: "die Rechnung", ar: "الحساب / الفاتورة", pr: "دي ريشنونغ", ex: "Die Rechnung, bitte.", exAr: "الحساب من فضلك." }
        ]
      },
      {
        id: "u4l2",
        title: "طعام لذيذ",
        fr: "Leckeres Essen",
        icon: "🍽️",
        desc: "أطعمة أساسية من كل بيت.",
        tip: "der / die / das ليست رفاهية: هي مفتاح قواعد الألمانية. لاحظ أداة كل طعام هنا.",
        items: [
          { fr: "der Käse", ar: "الجبن", pr: "دير كيزه", ex: "Ich mag Käse.", exAr: "أحب الجبن." },
          { fr: "der Apfel", ar: "التفاحة", pr: "دير أبفل", ex: "Der Apfel ist grün.", exAr: "التفاحة خضراء." },
          { fr: "die Orange", ar: "البرتقالة", pr: "دي أورانجه", ex: "Der Saft ist aus Orangen.", exAr: "العصير من البرتقال." },
          { fr: "das Hähnchen", ar: "الدجاج", pr: "داس هينشه", ex: "Das Hähnchen ist lecker.", exAr: "الدجاج لذيذ." },
          { fr: "der Reis", ar: "الأرز", pr: "دير رايس", ex: "Ich esse Reis mit Gemüse.", exAr: "آكل الأرز مع الخضار." },
          { fr: "der Salat", ar: "السلطة", pr: "دير زالات", ex: "Ein frischer Salat.", exAr: "سلطة طازجة." },
          { fr: "der Fisch", ar: "السمك", pr: "دير فيش", ex: "Der Fisch ist frisch.", exAr: "السمك طازج." },
          { fr: "der Kuchen", ar: "الكيك", pr: "دير كوخن", ex: "Ein Kuchen mit Schokolade.", exAr: "كيك بالشوكولاتة." },
          { fr: "das Ei", ar: "البيضة", pr: "داس آي", ex: "Ich möchte ein Ei.", exAr: "أريد بيضة." },
          { fr: "die Suppe", ar: "الشوربة", pr: "دي زوبه", ex: "Die Suppe ist warm.", exAr: "الشوربة دافئة." }
        ]
      }
    ]
  },
  {
    id: "u5",
    title: "الحيوانات",
    fr: "Tiere",
    icon: "🐾",
    color: "#1f8a70",
    desc: "أسماء الحيوانات مع أمثلة سهلة.",
    lessons: [
      {
        id: "u5l1",
        title: "حيوانات أليفة",
        fr: "Haustiere",
        icon: "🐱",
        desc: "القطة، الكلب، الطائر، والأرنب.",
        tip: "die Katze = القطة، der Kater = القط الذكر. الألمانية تفرّق بينهما!",
        items: [
          { fr: "die Katze", ar: "القطة", pr: "دي كاتسه", ex: "Die Katze schläft.", exAr: "القطة نائمة." },
          { fr: "der Hund", ar: "الكلب", pr: "دير هوند", ex: "Der Hund spielt.", exAr: "الكلب يلعب." },
          { fr: "der Vogel", ar: "الطائر", pr: "دير فوغل", ex: "Der Vogel singt.", exAr: "الطائر يغني." },
          { fr: "der Goldfisch", ar: "السمكة الذهبية", pr: "دير غولدفش", ex: "Der Goldfisch schwimmt.", exAr: "السمكة الذهبية تسبح." },
          { fr: "das Kaninchen", ar: "الأرنب", pr: "داس كانينشه", ex: "Das Kaninchen frisst eine Karotte.", exAr: "الأرنب يأكل جزرة." },
          { fr: "die Maus", ar: "الفأر", pr: "دي ماوس", ex: "Die Maus ist klein.", exAr: "الفأر صغير." },
          { fr: "das Pferd", ar: "الحصان", pr: "داس بفيرد", ex: "Das Pferd läuft schnell.", exAr: "الحصان يجري بسرعة." }
        ]
      },
      {
        id: "u5l2",
        title: "حيوانات أخرى",
        fr: "Andere Tiere",
        icon: "🦁",
        desc: "من البقرة إلى الأسد والفيل.",
        tip: "جمع die ينطق «دي» أيضاً، لكن الفعل يتغير: Die Tiere sind …",
        items: [
          { fr: "die Kuh", ar: "البقرة", pr: "دي كو", ex: "Die Kuh gibt Milch.", exAr: "البقرة تعطي الحليب." },
          { fr: "der Löwe", ar: "الأسد", pr: "دير لوفه", ex: "Der Löwe ist stark.", exAr: "الأسد قوي." },
          { fr: "der Elefant", ar: "الفيل", pr: "دير إلفانت", ex: "Der Elefant ist groß.", exAr: "الفيل كبير." },
          { fr: "der Affe", ar: "القرد", pr: "دير أفه", ex: "Der Affe klettert.", exAr: "القرد يتسلق." },
          { fr: "die Ente", ar: "البطة", pr: "دي إنته", ex: "Die Ente schwimmt.", exAr: "البطة تسبح." },
          { fr: "das Huhn", ar: "الدجاجة", pr: "داس هون", ex: "Das Huhn legt Eier.", exAr: "الدجاجة تضع البيض." },
          { fr: "die Schlange", ar: "الثعبان", pr: "دي شلانغه", ex: "Die Schlange ist lang.", exAr: "الثعبان طويل." },
          { fr: "der Bär", ar: "الدب", pr: "دير بير", ex: "Der Bär schläft im Winter.", exAr: "الدب ينام في الشتاء." }
        ]
      }
    ]
  },
  {
    id: "u6",
    title: "الوقت",
    fr: "Zeit",
    icon: "📅",
    color: "#7b5ea7",
    desc: "الأيام والشهور وكيف تتكلم عن الوقت.",
    lessons: [
      {
        id: "u6l1",
        title: "أيام الأسبوع",
        fr: "Wochentage",
        icon: "🗓️",
        desc: "من الاثنين إلى الأحد.",
        tip: "أيام الأسبوع تُكتب بحرف كبير في الألمانية: Montag, Dienstag… تعلّمها كأسماء.",
        items: [
          { fr: "Montag", ar: "الاثنين", pr: "مونتاغ", ex: "Am Montag arbeite ich.", exAr: "الاثنين أعمل." },
          { fr: "Dienstag", ar: "الثلاثاء", pr: "دينستاغ", ex: "Dienstag ist mein Kurs.", exAr: "الثلاثاء هو يوم دورتي." },
          { fr: "Mittwoch", ar: "الأربعاء", pr: "ميتفوخ", ex: "Am Mittwoch gehe ich schwimmen.", exAr: "الأربعاء أذهب للسباحة." },
          { fr: "Donnerstag", ar: "الخميس", pr: "دونرستاغ", ex: "Donnerstag regnet es.", exAr: "الخميس تمطر." },
          { fr: "Freitag", ar: "الجمعة", pr: "فرايتاغ", ex: "Freitag ist mein Lieblingstag.", exAr: "الجمعة يومي المفضل." },
          { fr: "Samstag", ar: "السبت", pr: "زامستاغ", ex: "Samstag schlafe ich lange.", exAr: "السبت أنام طويلاً." },
          { fr: "Sonntag", ar: "الأحد", pr: "زونتاغ", ex: "Sonntag ist Ruhetag.", exAr: "الأحد يوم راحة." }
        ]
      },
      {
        id: "u6l2",
        title: "شهور السنة",
        fr: "Monate",
        icon: "📆",
        desc: "الشهور الاثنا عشر.",
        tip: "الشهور أيضاً بحرف كبير في الألمانية: Januar, Februar…",
        items: [
          { fr: "Januar", ar: "يناير", pr: "يانوار", ex: "Januar ist kalt.", exAr: "يناير بارد." },
          { fr: "Februar", ar: "فبراير", pr: "فيبروار", ex: "Februar ist kurz.", exAr: "فبراير قصير." },
          { fr: "März", ar: "مارس", pr: "ميرتس", ex: "Im März beginnt der Frühling.", exAr: "في مارس يبدأ الربيع." },
          { fr: "April", ar: "أبريل", pr: "أبريل", ex: "April ist mild.", exAr: "أبريل معتدل." },
          { fr: "Mai", ar: "مايو", pr: "ماي", ex: "Der Mai ist schön.", exAr: "مايو جميل." },
          { fr: "Juni", ar: "يونيو", pr: "يوني", ex: "Im Juni ist es warm.", exAr: "في يونيو الجو دافئ." },
          { fr: "Juli", ar: "يوليو", pr: "يولي", ex: "Juli ist Sommer.", exAr: "يوليو صيف." },
          { fr: "August", ar: "أغسطس", pr: "أوغوست", ex: "August ist sehr heiß.", exAr: "أغسطس حار جداً." },
          { fr: "September", ar: "سبتمبر", pr: "زيبتيمبر", ex: "September ist die Schulzeit.", exAr: "سبتمبر وقت المدرسة." },
          { fr: "Oktober", ar: "أكتوبر", pr: "أوكتوبر", ex: "Oktober ist angenehm.", exAr: "أكتوبر لطيف." },
          { fr: "November", ar: "نوفمبر", pr: "نوفمبر", ex: "November ist regnerisch.", exAr: "نوفمبر ممطر." },
          { fr: "Dezember", ar: "ديسمبر", pr: "ديتسيمبر", ex: "Dezember ist Weihnachtszeit.", exAr: "ديسمبر وقت الكريسماس." }
        ]
      },
      {
        id: "u6l3",
        title: "كلمات الوقت",
        fr: "Zeitwörter",
        icon: "⏰",
        desc: "اليوم، غداً، أمس، الصباح، والمساء.",
        tip: "morgen (بحرف صغير) = غداً، der Morgen (بحرف كبير) = الصباح. الحرف الكبير يغيّر المعنى!",
        items: [
          { fr: "heute", ar: "اليوم", pr: "هويته", ex: "Heute bin ich glücklich.", exAr: "اليوم أنا سعيد." },
          { fr: "morgen", ar: "غداً", pr: "مورغن", ex: "Bis morgen!", exAr: "إلى الغد!" },
          { fr: "gestern", ar: "أمس", pr: "غيسترن", ex: "Gestern habe ich einen Apfel gegessen.", exAr: "أمس أكلت تفاحة." },
          { fr: "jetzt", ar: "الآن", pr: "ييتست", ex: "Jetzt beginnen wir.", exAr: "الآن نبدأ." },
          { fr: "der Morgen", ar: "الصباح", pr: "دير مورغن", ex: "Am Morgen trinke ich Kaffee.", exAr: "في الصباح أشرب القهوة." },
          { fr: "der Abend", ar: "المساء", pr: "دير آبند", ex: "Am Abend lese ich.", exAr: "في المساء أقرأ." },
          { fr: "die Woche", ar: "الأسبوع", pr: "دي فوخه", ex: "Eine Woche hat sieben Tage.", exAr: "الأسبوع سبعة أيام." },
          { fr: "die Uhr", ar: "الساعة", pr: "دي أور", ex: "Wie viel Uhr ist es?", exAr: "كم الساعة؟" }
        ]
      }
    ]
  },
  {
    id: "u7",
    title: "في المدينة",
    fr: "In der Stadt",
    icon: "🏙️",
    color: "#1f5fbf",
    desc: "الأماكن والاتجاهات حتى لا تتوه.",
    lessons: [
      {
        id: "u7l1",
        title: "أماكن المدينة",
        fr: "Orte in der Stadt",
        icon: "📍",
        desc: "المحطة، الفندق، الصيدلية، والمزيد.",
        tip: "في المدينة ستسمع دائماً: Wo ist …? = أين …؟ ورد عليها بـ … ist hier / dort.",
        items: [
          { fr: "der Bahnhof", ar: "محطة القطار", pr: "دير بانوف", ex: "Der Bahnhof ist weit.", exAr: "محطة القطار بعيدة." },
          { fr: "das Hotel", ar: "الفندق", pr: "داس هوتل", ex: "Das Hotel ist nah.", exAr: "الفندق قريب." },
          { fr: "das Restaurant", ar: "المطعم", pr: "داس ريستوران", ex: "Das Restaurant ist offen.", exAr: "المطعم مفتوح." },
          { fr: "der Laden", ar: "المتجر", pr: "دير لادن", ex: "Der Laden ist groß.", exAr: "المتجر كبير." },
          { fr: "die Apotheke", ar: "الصيدلية", pr: "دي أبوتيكه", ex: "Die Apotheke ist hier.", exAr: "الصيدلية هنا." },
          { fr: "das Krankenhaus", ar: "المستشفى", pr: "داس كرانكنهاوس", ex: "Das Krankenhaus ist rechts.", exAr: "المستشفى على اليمين." },
          { fr: "die Bank", ar: "البنك", pr: "دي بانك", ex: "Die Bank ist geschlossen.", exAr: "البنك مغلق." },
          { fr: "die Schule", ar: "المدرسة", pr: "دي شوله", ex: "Die Schule ist in der Nähe.", exAr: "المدرسة قريبة." },
          { fr: "die Straße", ar: "الشارع", pr: "دي شتراسه", ex: "Die Straße ist ruhig.", exAr: "الشارع هادئ." },
          { fr: "der Strand", ar: "الشاطئ", pr: "دير شتراند", ex: "Der Strand ist schön.", exAr: "الشاطئ جميل." }
        ]
      },
      {
        id: "u7l2",
        title: "السؤال عن الطريق",
        fr: "Wegbeschreibung",
        icon: "🧭",
        desc: "عبارات ستستخدمها في أي رحلة.",
        tip: "rechts = يمين، links = يسار، geradeaus = على طول. استخدم Sie مع الغرباء.",
        items: [
          { fr: "Wo ist der Bahnhof?", ar: "أين محطة القطار؟", pr: "فو إست دير بانوف", ex: "Entschuldigung, wo ist der Bahnhof?", exAr: "عذراً، أين محطة القطار؟" },
          { fr: "Gehen Sie geradeaus", ar: "اذهب على طول", pr: "غيهن زي غيرادهأوس", ex: "Gehen Sie geradeaus bis zur Bank.", exAr: "اذهب على طول حتى البنك." },
          { fr: "Biegen Sie rechts ab", ar: "انعطف يميناً", pr: "بيغين زي ريشتس أب", ex: "Biegen Sie rechts ab, dann sehen Sie das Hotel.", exAr: "انعطف يميناً ثم سترى الفندق." },
          { fr: "Biegen Sie links ab", ar: "انعطف يساراً", pr: "بيغين زي لينكس أب", ex: "Biegen Sie links ab an der Ampel.", exAr: "انعطف يساراً عند الإشارة." },
          { fr: "Ist es weit?", ar: "هل هو بعيد؟", pr: "إست إس فايت", ex: "Ist es weit von hier?", exAr: "هل هو بعيد من هنا؟" },
          { fr: "Es ist nah", ar: "إنه قريب", pr: "إس إست ناه", ex: "Ja, es ist nah.", exAr: "نعم، إنه قريب." },
          { fr: "Was kostet das?", ar: "كم السعر؟", pr: "فاس كوستت داس", ex: "Was kostet das Buch?", exAr: "كم سعر هذا الكتاب؟" },
          { fr: "Ich habe mich verlaufen", ar: "أنا تائه / تائهة", pr: "إش هابه ميش فيرلاوفن", ex: "Hilfe, ich habe mich verlaufen.", exAr: "ساعدوني، أنا تائه." }
        ]
      }
    ]
  },
  {
    id: "u8",
    title: "الأفعال والجمل",
    fr: "Verben und Sätze",
    icon: "💬",
    color: "#d96a1f",
    desc: "أهم الأفعال والجمل اليومية.",
    lessons: [
      {
        id: "u8l1",
        title: "فعل sein",
        fr: "Das Verb sein",
        icon: "🧩",
        desc: "فعل «يكون»: أنا، أنت، هو، هي…",
        tip: "sein = يكون، أهم فعل في الألمانية. احفظ تصريفه جيداً، لأنه يأتي في كل جملة تقريباً.",
        items: [
          { fr: "ich bin", ar: "أنا أكون / أنا", pr: "إش بين", ex: "Ich bin Student.", exAr: "أنا طالب." },
          { fr: "du bist", ar: "أنت تكون", pr: "دو بيست", ex: "Du bist nett.", exAr: "أنت لطيف." },
          { fr: "er ist", ar: "هو يكون", pr: "إير إست", ex: "Er ist Deutscher.", exAr: "هو ألماني." },
          { fr: "sie ist", ar: "هي تكون", pr: "زي إست", ex: "Sie ist Lehrerin.", exAr: "هي مدرسة." },
          { fr: "es ist", ar: "هو / هي (محايد)", pr: "إس إست", ex: "Es ist kalt heute.", exAr: "الجو بارد اليوم." },
          { fr: "wir sind", ar: "نحن نكون", pr: "فير زينت", ex: "Wir sind bereit.", exAr: "نحن مستعدون." },
          { fr: "ihr seid", ar: "أنتم تكونون", pr: "إير زايت", ex: "Ihr seid hier.", exAr: "أنتم هنا." },
          { fr: "sie sind", ar: "هم / هنّ يكونون", pr: "زي زينت", ex: "Sie sind Freunde.", exAr: "هم أصدقاء." }
        ]
      },
      {
        id: "u8l2",
        title: "فعل haben",
        fr: "Das Verb haben",
        icon: "🎒",
        desc: "فعل «يملك / عنده» مع الجوع والعطش.",
        tip: "haben = يملك. الألمانية تقول Ich habe Hunger (عندي جوع) وليس «أنا جائع» حرفياً.",
        items: [
          { fr: "ich habe", ar: "عندي / أملك", pr: "إش هابه", ex: "Ich habe eine Katze.", exAr: "عندي قطة." },
          { fr: "du hast", ar: "عندك", pr: "دو هاست", ex: "Du hast recht.", exAr: "أنت محق." },
          { fr: "er hat", ar: "عنده", pr: "إير هات", ex: "Er hat Hunger.", exAr: "هو جائع." },
          { fr: "sie hat", ar: "عندها", pr: "زي هات", ex: "Sie hat Durst.", exAr: "هي عطشانة." },
          { fr: "wir haben", ar: "عندنا", pr: "فير هابن", ex: "Wir haben Zeit.", exAr: "عندنا وقت." },
          { fr: "ihr habt", ar: "عندكم", pr: "إير هابت", ex: "Ihr habt ein Auto.", exAr: "عندكم سيارة." },
          { fr: "sie haben", ar: "عندهم / عندهنّ", pr: "زي هابن", ex: "Sie haben zwei Kinder.", exAr: "عندهم طفلان." },
          { fr: "Haben Sie …?", ar: "هل عندكم …؟ (رسمي)", pr: "هابن زي", ex: "Haben Sie Wasser?", exAr: "هل عندكم ماء؟" }
        ]
      },
      {
        id: "u8l3",
        title: "أفعال يومية",
        fr: "Alltagsverben",
        icon: "🏃",
        desc: "آكل، أشرب، أذهب، أحب…",
        tip: "مع ich تصبح النهاية -e غالباً: ich esse, ich trinke, ich gehe. لاحظ الحذف عند ich spreche.",
        items: [
          { fr: "ich esse", ar: "آكل", pr: "إش إسه", ex: "Ich esse einen Apfel.", exAr: "آكل تفاحة." },
          { fr: "ich trinke", ar: "أشرب", pr: "إش ترينكه", ex: "Ich trinke Wasser.", exAr: "أشرب الماء." },
          { fr: "ich gehe", ar: "أذهب", pr: "إش غيه", ex: "Ich gehe zur Arbeit.", exAr: "أذهب إلى العمل." },
          { fr: "ich mache", ar: "أفعل / أصنع", pr: "إش ماخه", ex: "Ich mache Sport.", exAr: "أمارس الرياضة." },
          { fr: "ich spreche", ar: "أتحدث", pr: "إش شبرشه", ex: "Ich spreche Deutsch.", exAr: "أتحدث الألمانية." },
          { fr: "ich liebe", ar: "أحب", pr: "إش ليبه", ex: "Ich liebe Musik.", exAr: "أحب الموسيقى." },
          { fr: "ich möchte", ar: "أريد / أرغب", pr: "إش موشته", ex: "Ich möchte einen Kaffee.", exAr: "أريد قهوة." },
          { fr: "ich kann", ar: "أستطيع", pr: "إش كان", ex: "Ich kann helfen.", exAr: "أستطيع المساعدة." }
        ]
      }
    ]
  },
  {
    id: "u9",
    title: "الجسم والملابس",
    fr: "Körper und Kleidung",
    icon: "👕",
    color: "#b84a8a",
    desc: "أعضاء الجسم والملابس.",
    lessons: [
      {
        id: "u9l1",
        title: "أعضاء الجسم",
        fr: "Der Körper",
        icon: "🫀",
        desc: "الرأس، اليد، القدم، والعيون.",
        tip: "das Auge مفرد، die Augen جمع. الألمانية تغيّر شكل الجمع، فلا تقع في فخ القاعدة الواحدة.",
        items: [
          { fr: "der Kopf", ar: "الرأس", pr: "دير كوبف", ex: "Ich habe Kopfschmerzen.", exAr: "رأسي يؤلمني." },
          { fr: "die Hand", ar: "اليد", pr: "دي هاند", ex: "Gib mir die Hand.", exAr: "أعطني يدك." },
          { fr: "der Fuß", ar: "القدم", pr: "دير فوس", ex: "Mein Fuß tut weh.", exAr: "قدمي تؤلمني." },
          { fr: "das Herz", ar: "القلب", pr: "داس هيرتس", ex: "Das Herz schlägt schnell.", exAr: "القلب ينبض بسرعة." },
          { fr: "die Augen", ar: "العيون", pr: "دي أوغن", ex: "Sie hat schöne Augen.", exAr: "لديها عيون جميلة." },
          { fr: "der Mund", ar: "الفم", pr: "دير موند", ex: "Öffne den Mund, bitte.", exAr: "افتح فمك من فضلك." },
          { fr: "die Nase", ar: "الأنف", pr: "دي نازه", ex: "Meine Nase ist rot.", exAr: "أنفي أحمر." },
          { fr: "das Ohr", ar: "الأذن", pr: "داس أور", ex: "Ich höre mit dem Ohr.", exAr: "أسمع بأذني." }
        ]
      },
      {
        id: "u9l2",
        title: "الملابس",
        fr: "Kleidung",
        icon: "🧥",
        desc: "من القميص إلى الحذاء.",
        tip: "die Schuhe دائماً جمع، مثل «الأحذية». المفرد der Schuh.",
        items: [
          { fr: "die Hose", ar: "البنطلون", pr: "دي هوزه", ex: "Die Hose ist schwarz.", exAr: "البنطلون أسود." },
          { fr: "das Hemd", ar: "القميص", pr: "داس هيمت", ex: "Das Hemd ist weiß.", exAr: "القميص أبيض." },
          { fr: "das Kleid", ar: "الفستان", pr: "داس كلايد", ex: "Das Kleid ist schön.", exAr: "الفستان جميل." },
          { fr: "die Schuhe", ar: "الأحذية", pr: "دي شويه", ex: "Die Schuhe sind neu.", exAr: "الأحذية جديدة." },
          { fr: "der Hut", ar: "القبعة", pr: "دير هوت", ex: "Der Hut ist groß.", exAr: "القبعة كبيرة." },
          { fr: "die Jacke", ar: "السترة", pr: "دي ياكه", ex: "Die Jacke ist warm.", exAr: "السترة دافئة." },
          { fr: "die Brille", ar: "النظارة", pr: "دي بريله", ex: "Ich trage eine Brille.", exAr: "أرتدي نظارة." }
        ]
      }
    ]
  }
];

/* ---------- German alphabet (26 letters + umlauts + ß) ---------- */
const ALPHABET = [
  { letter: "A", name: "آ", word: "Apfel", wordAr: "تفاحة" },
  { letter: "Ä", name: "آ-أوملاوت", word: "Äpfel", wordAr: "تفاحات" },
  { letter: "B", name: "بيه", word: "Ball", wordAr: "كرة" },
  { letter: "C", name: "تسيه", word: "Computer", wordAr: "حاسوب" },
  { letter: "D", name: "ديه", word: "Danke", wordAr: "شكراً" },
  { letter: "E", name: "إيه", word: "Elefant", wordAr: "فيل" },
  { letter: "F", name: "إف", word: "Fisch", wordAr: "سمكة" },
  { letter: "G", name: "غيه", word: "Garten", wordAr: "حديقة" },
  { letter: "H", name: "ها", word: "Haus", wordAr: "منزل" },
  { letter: "I", name: "إي", word: "Insel", wordAr: "جزيرة" },
  { letter: "J", name: "يوت", word: "Jahr", wordAr: "سنة" },
  { letter: "K", name: "كا", word: "Katze", wordAr: "قطة" },
  { letter: "L", name: "إل", word: "Lampe", wordAr: "مصباح" },
  { letter: "M", name: "إم", word: "Mutter", wordAr: "أم" },
  { letter: "N", name: "إن", word: "Nacht", wordAr: "ليل" },
  { letter: "O", name: "أو", word: "Obst", wordAr: "فاكهة" },
  { letter: "Ö", name: "أو-أوملاوت", word: "Öl", wordAr: "زيت" },
  { letter: "P", name: "بي", word: "Papier", wordAr: "ورق" },
  { letter: "Q", name: "كو", word: "Quelle", wordAr: "نبع" },
  { letter: "R", name: "إر", word: "Rot", wordAr: "أحمر" },
  { letter: "S", name: "إس", word: "Sonne", wordAr: "شمس" },
  { letter: "ß", name: "إس-تسيت", word: "Straße", wordAr: "شارع" },
  { letter: "T", name: "تيه", word: "Tisch", wordAr: "طاولة" },
  { letter: "U", name: "أو", word: "Uhr", wordAr: "ساعة" },
  { letter: "Ü", name: "أو-أوملاوت", word: "Übung", wordAr: "تمرين" },
  { letter: "V", name: "فاو", word: "Vater", wordAr: "أب" },
  { letter: "W", name: "فيه", word: "Wasser", wordAr: "ماء" },
  { letter: "X", name: "إكس", word: "Xylophon", wordAr: "زيلوفون" },
  { letter: "Y", name: "إبسيلون", word: "Yoga", wordAr: "يوغا" },
  { letter: "Z", name: "تسيت", word: "Zug", wordAr: "قطار" }
];

window.COURSE = COURSE;
window.ALPHABET = ALPHABET;
