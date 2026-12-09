# طوبى | Tooba

**أذكار الصباح والمساء وما يتبعها، تطبيق ويب وتطبيق أندرويد، بلا إعلانات.**
Morning and evening adhkar, as a web app and an Android app, with no ads.

- الموقع | Website: https://toobaapp.com
- Google Play: https://play.google.com/store/apps/details?id=com.toobaapp.tooba

طوبى صدقة جارية عن صاحبها ووالديه وزوجته وأقاربه وعن المسلمين، نسأل الله القبول.
Tooba is a sadaqa jariyah (ongoing charity) for its author, his parents, his wife, his relatives and all Muslims. We ask Allah to accept it.

## ما في هذا المستودع | What is here

| الملف | الوظيفة |
|---|---|
| `index.html` | التطبيق كاملًا في صفحة واحدة (الواجهة والأذكار والمنطق) |
| `sw.js`, `manifest.webmanifest` | العمل دون اتصال وتثبيت التطبيق (PWA) |
| `fonts/` | الخطوط (راجع [THIRD_PARTY.md](THIRD_PARTY.md)) |
| `index.js`, `wrangler.toml`, `schema.sql`, `generate-vapid.mjs` | خادم الإشعارات والمزامنة (Cloudflare Worker) |
| `privacy.html` | سياسة الخصوصية |

الموقع منشور على Cloudflare Pages من جذر هذا المستودع مباشرة. تطبيق أندرويد يغلّف الصفحة نفسها بواسطة Capacitor.

## تشغيل نسختك | Run your own copy

1. **الموقع:** هو ملفات ثابتة، فانشر جذر المستودع على أي استضافة ثابتة (Cloudflare Pages أو GitHub Pages أو غيرهما). للتجربة محليًا: `npx serve .`
2. **غيّر الهوية:** ضع اسمك وشعارك، وغيّر الدومين ومعرّف الحزمة. اسم «طوبى» وشعارها محجوزان، انظر [BRAND.md](BRAND.md).
3. **الإشعارات والمزامنة (اختياري):** تحتاج Worker خاصًا بك كما في القسم التالي، وإلا فاترك الميزة.

## خادم الإشعارات والمزامنة (Cloudflare Worker)

يُرسل إشعار التذكير في الوقت الذي يختاره المستخدم (صباحًا و/أو مساءً) حتى لو كان التطبيق مغلقًا، ويخدم مزامنة الأجهزة بالـQR. يعمل على المسار `/api/*` من دومين الموقع.

> المطلوب: Node.js، وحساب Cloudflare عليه دومين خاص بك.
> ⚠️ ملف `wrangler.toml` الحالي يحمل معرّف قاعدة بيانات ودومين طوبى الرسمي. **استبدلهما بما يخصك**، ولا تنشر نسختك على دومين طوبى.

من جذر المستودع، نفّذ بالترتيب:

1. تسجيل الدخول: `npx wrangler login`
2. إنشاء قاعدة البيانات، ثم ضع `database_id` الناتج في `wrangler.toml`، وغيّر `routes` إلى دومينك: `npx wrangler d1 create tooba-push`
3. إنشاء الجداول: `npx wrangler d1 execute tooba-push --remote --file=schema.sql`
4. توليد مفاتيح التشفير (VAPID): `node generate-vapid.mjs`
5. حفظ القيمتين كأسرار (يطلب لصق القيمة في كل مرة):
   `npx wrangler secret put VAPID_PUBLIC` ثم `npx wrangler secret put VAPID_PRIVATE`
   ⚠️ المفتاح الخاص سرّي، لا تضعه في Git ولا ترسله لأحد.
6. النشر: `npx wrangler deploy`
7. التحقق: افتح `https://<دومينك>/api/key` ويجب أن يظهر نص طويل (المفتاح العام).

### التجربة
1. ثبّت التطبيق على جوالك (على آيفون من الشاشة الرئيسية).
2. افتحه، واضغط أيقونة الجرس، واختر وقتًا بعد دقيقتين، واضغط «تفعيل التذكير بالإشعارات» ووافق على الإذن.
3. اقفل التطبيق وانتظر الإشعار.

### ملاحظات
- متابعة السجلات لحظيًا: `npx wrangler tail`.
- الباقة المجانية تسمح بحوالي 45 إشعارًا في الدقيقة (حد Cloudflare للطلبات الخارجية). إن زاد المشتركون على أوقات شائعة فانتقل لباقة Workers المدفوعة وارفع `MAX_PER_RUN` في `index.js`.
- لا تُحفظ بيانات شخصية: فقط رابط اشتراك الجهاز ووقتا التذكير والمنطقة الزمنية، ويُحذف الاشتراك عند إيقاف التذكير أو إلغاء المتصفح له.
- نص الإشعار ثابت ويُحدَّد من التطبيق: قبل الساعة 3 عصرًا بتوقيت الجهاز أذكار الصباح، وبعدها أذكار المساء.

## الترخيص والهوية | License & Brand

**العربية:** الكود متاح للجميع بترخيص [Apache-2.0](LICENSE). كل شيء مفتوح بما فيه الأيقونات والتصاميم، عدا أمرين محجوزين للتطبيق الرسمي: اسم «طوبى» وشعارها. فإن بنيت على الكود فضع اسمك وشعارك. التفاصيل في [BRAND.md](BRAND.md). والخطوط والمكونات الخارجية لها شروطها في [THIRD_PARTY.md](THIRD_PARTY.md).

**English:** The code is open under [Apache-2.0](LICENSE). Everything, including icons and designs, is open; only two things are reserved for the official app: the name "Tooba" and its logo. If you build on the code, use your own name and logo. See [BRAND.md](BRAND.md). Fonts and third-party components keep their own terms in [THIRD_PARTY.md](THIRD_PARTY.md).
