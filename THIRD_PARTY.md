# Third-party components | مكونات من أطراف أخرى

These are NOT covered by this repository's Apache-2.0 license. Each keeps its own owner and terms.
هذه المكونات خارج ترخيص Apache-2.0 للمستودع، ولكل منها مالكه وشروطه.

| Component | Used for | Owner / License |
|---|---|---|
| Amiri (`fonts/amiri-*`) | Adhkar text | SIL Open Font License 1.1 |
| Noto Naskh Arabic (`fonts/naskh-*`) | Arabic text | SIL Open Font License 1.1 |
| IBM Plex Sans Arabic (`fonts/plex-*`) | UI text | SIL Open Font License 1.1 |
| KFGQPC HAFS Uthmanic Script, v0.18 (`fonts/hafs.ttf`) | Quran text display | King Fahd Glorious Quran Printing Complex (KFGQPC) — see below |
| QCF BSML (`fonts/QCF_BSML.TTF`) | Surah title frame and basmala | KFGQPC — see below |
| QCF4 Hafs page fonts and QBSML (`fonts/qcf4/`) | Printed-style Mushaf pages | KFGQPC — see below |
| Quran text, Hafs narration (embedded in `index.html`) | Mushaf | KFGQPC — see below |
| Al-Tafsir al-Muyassar (`tafsir.js`) | Tafsir of a verse | KFGQPC — see below |
| Mushaf line layout (embedded in `index.html`, converted to our format) | Page and line breaks | [Zad Almuslim data](https://github.com/Ah-Bassiouny/zad-quran-data), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| Capacitor and its plugins (in the Android project) | Android shell | MIT |

OFL fonts may be redistributed provided the OFL text and copyright notices are kept.

## Mushaf line layout (Zad Almuslim)

The page and line breaks come from `data/mushaf-lines.json` of the [Zad Almuslim data project](https://github.com/Ah-Bassiouny/zad-quran-data), licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). We converted it to our own format. **It may not be used commercially**, and you must credit the source. The Apache license does not apply to it.

توزيع صفحات المصحف وسطوره من بيانات «زاد المسلم» برخصة CC BY-NC 4.0 مع تعديل صيغتها: لا يُستعمل تجاريًا، وتجب نسبته.

## King Fahd Glorious Quran Printing Complex materials

- **Owner and attribution:** مجمع الملك فهد لطباعة المصحف الشريف / King Fahd Glorious Quran Printing Complex, Madinah (https://qurancomplex.gov.sa). These materials are credited to the Complex alone and must never be attributed to anyone else.
- **What is included:** the Hafs font, the BSML frame font, the QCF4 page fonts, the Quran text and Al-Tafsir al-Muyassar.
- **License embedded in the Hafs font:** free of cost to use, copy and distribute; the font may not be sold, modified, altered, reverse engineered or reproduced. Its copyright line also states that it may not be reproduced or modified without the Complex's written approval. The file is kept here unmodified.
- **BSML frame font:** the TTF file, unmodified.
- **QCF4 page fonts:** the TTF files from the Complex's Mushaf-Publisher 3.16 package, unmodified, used non-commercially. The fonts state: all rights reserved.
- **Source:** the QCF4 page fonts come from the Complex's website (Mushaf-Publisher 3.16). The other files came from public mirrors and have not all been matched against its official downloads.
- **Not confirmed by us in writing:** permission to include these materials in the app, the website and this public repository. We have written to the Complex. If it objects, they will be removed.
- **These materials are not licensed by this repository.** If you build your own app, get them from the Complex's official site and check its current terms.

هذه المواد ملك لمجمع الملك فهد وحده، ولا تُنسب لغيره، ولا تُباع ولا تُعدَّل، وليست مشمولة بترخيص Apache. من أراد البناء على الكود فليأخذها بنفسه من موقع المجمع الرسمي ويراجع شروطه.
