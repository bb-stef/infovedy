---
title: Ukrajinští uprchlíci a český trh práce
poradi: 3
perex: Ovlivnil příliv uprchlíků v roce 2022 zaměstnanost místních? Studie hledá odpověď ve statisících pozorování.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Studie zkoumá, jak náhlý příliv ukrajinských uprchlíků v roce 2022 ovlivnil lokální trhy práce v České republice a pracovní výsledky místních obyvatel. Česko přijalo zákon Lex Ukrajina, díky kterému uprchlíci získali neomezený přístup na trh práce. Do konce roku 2022 tak bylo oficiálně zaměstnáno asi 75 tisíc uprchlíků.

Výzkum hodnotil dopady jak na extenzivní marži (pravděpodobnost zaměstnání, nezaměstnanosti a ekonomické neaktivity místních pracovníků), tak na intenzivní marži (počet hodin týdně odpracovaných zaměstnanými místními obyvateli).

## Jak (data a metoda)

Primárním zdrojem dat bylo Výběrové šetření pracovních sil (*Labour Force Sample Survey*, LFSS). Výzkumnice díky němu pracovaly s individuálními údaji na mikroúrovni o vzorku místních obyvatel od 15 let v období od 1. čtvrtletí 2019 do 4. čtvrtletí 2022. Celkem získaly asi 680 tisíc pozorování zhruba 180 tisíc obyvatel.

Český statistický úřad ve druhé polovině roku 2022 přestal poskytovat unikátní identifikátory osob. Autorky proto obnovily panelovou strukturu dat dvoustupňovým párováním: nejprve deterministicky podle časově neměnných proměnných, čímž spárovaly 67 % pozorování, a poté pravděpodobnostním modelem Random Forest (natrénovaným na datech z 1. čtvrtletí 2019 a 2. čtvrtletí 2022) s přesností 99,58 %.

K hledání příčinných souvislostí v datech slouží statický model s obousměrnými fixními efekty (*static two-way fixed effects*, TWFE). Výzkumnice si však uvědomují jeho možné limity a zkreslení (např. nedokáže přirozeně zachytit dynamiku), a proto použily také metodu rozdílu v rozdílech (*difference-in-differences*, DiD) v modernější a přesnější variantě. Modely DiD dále zpřesnily párováním podle individuálních charakteristik a podle trendů závislých proměnných před rokem 2022 na úrovni okresu, pohlaví, vzdělání a odvětví.

Identifikační strategie studie stojí na přirozeném experimentu. Autorky vycházejí ze statistik z roku 2021, podle kterých určují obvyklou míru zaměstnanosti ukrajinské diaspory. Používají tři varianty proměnné zásahu (*treatment*), z nichž každá má zachytit výrazný nárůst či pokles zaměstnanosti Ukrajinců v jednotlivých čtvrtletích roku 2022 ve srovnání s rokem 2021.

## Co z toho plyne

V rámci extenzivní marže nebyl zjištěn žádný ekonomicky významný dopad na populaci Česka jako celek, a to bez ohledu na pohlaví nebo vzdělání. V odvětvích s největší koncentrací uprchlíků (např. zpracovatelský průmysl, administrativa, stavebnictví) se objevil mírný pokles pravděpodobnosti zaměstnání u místních mužů; autorky ale kvůli menšímu vzorku upozorňují na nutnost opatrnosti. U pracovníků narozených v zahraničí, kteří v Česku žili už dříve, se ukázal mírný pokles zaměstnanosti a nárůst nezaměstnanosti.

V rámci intenzivní marže se příliv uprchlíků statisticky projevil v počtu hodin odpracovaných místními. Podle preferovaného modelu DiD(4) odpracují ženy o 0,14 až 0,17 hodiny týdně více, muži o 0,09 až 0,22 hodiny týdně více. U žen tento pozitivní efekt táhnou především ženy se středoškolským vzděláním. Nárůst u žen byl výrazný také v odvětvích nejvíce zasažených příchodem uprchlíků (výroba, administrativa, služby).

## Přínos

Studie nevychází z big data v užším smyslu: jejím základem je výběrové šetření. Do sond jsme ji zařadili, protože ukazuje typickou práci s velkými propojenými soubory dat – statisíce pozorování, administrativní záznamy a strojové učení (Random Forest) použité k jejich propojení.

Studie kombinuje individuální data na mikroúrovni se čtvrtletními administrativními záznamy z velkých databází. Autorky navíc vyřešily problém ztráty unikátních identifikátorů osob: panelovou strukturu obnovily dvoustupňovým párováním, nejprve deterministicky podle neměnných charakteristik a poté pravděpodobnostně pomocí modelu Random Forest.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- POSTEPSKA, A. a A. VOLOSHYNA, 2024. *The Effect of Ukrainian Refugees on the Local Labour Markets: The Case of Czechia*. IZA Discussion Paper č. 16965. Bonn: IZA. Dostupné z: <https://www.iza.org/publications/dp/16965/the-effect-of-ukrainian-refugees-on-the-local-labour-markets-the-case-of-czechia>

</details>
