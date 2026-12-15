---
title: Ukrajinští uprchlíci a český trh práce
poradi: 3
perex: Ovlivnil příliv uprchlíků v roce 2022 zaměstnanost místních? Studie hledá odpověď ve statisících pozorování.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Cílem studie bylo vyhodnotit krátkodobý dopad náhlého přílivu legálně zaměstnaných ukrajinských uprchlíků na lokální trhy práce v České republice v roce 2022. Česko udělilo dočasnou ochranu přibližně 433 tisícům uprchlíků a díky zákonu Lex Ukrajina jim umožnilo volný přístup na místní trh práce. Do konce roku 2022 tak bylo oficiálně zaměstnáno asi 75 tisíc uprchlíků.

Autorky se zaměřily na dopady na místní pracovníky, mezi které patřili čeští občané i cizinci z jiných zemí než Ukrajiny. Výzkum hodnotil dopady jak na extenzivní marži (pravděpodobnost zaměstnání, nezaměstnanosti a ekonomické neaktivity místních pracovníků), tak na intenzivní marži (počet hodin týdně odpracovaných zaměstnanými místními obyvateli), a to podle pohlaví, vzdělání, odvětví, typu pracovní smlouvy a země narození.

## Jak (data a metoda)

Autorky nesbíraly vlastní data, ale propojily čtyři oficiální zdroje ze 77 okresů České republiky. Primárním zdrojem byla individuální mikrodata z Výběrového šetření pracovních sil (VŠPS, *Labour Force Sample Survey*, LFSS) v období od 1. čtvrtletí 2019 do 4. čtvrtletí 2022. Celkem získaly asi 680 tisíc pozorování zhruba 180 tisíc obyvatel. K těmto datům připojily měsíční okresní statistiky Ministerstva práce a sociálních věcí o legálně zaměstnaných cizincích, měsíční registry Ministerstva vnitra o pobytu a dočasné ochraně a okresní ukazatele ČSÚ včetně výsledků Sčítání lidu 2021.

Podstatným metodickým krokem bylo obnovení panelové struktury dat poté, co ČSÚ ve 3. a 4. čtvrtletí 2022 z regulačních důvodů přestal poskytovat unikátní identifikátory osob. Autorky proto nejprve použily deterministické párování podle časově neměnných proměnných a spárovaly tak přibližně 67 % záznamů. Pak nasadily pravděpodobnostní párování záznamů (*record linkage*) pomocí modelu strojového učení Random Forest (natrénovaného na datech od 1. čtvrtletí 2019 do 2. čtvrtletí 2022) s přesností 99,58 %.

K hledání příčinných souvislostí v datech slouží statický model s obousměrnými fixními efekty (*static two-way fixed effects*, TWFE). Výzkumnice si však uvědomují jeho možné limity a zkreslení (např. nedokáže přirozeně zachytit dynamiku), a proto použily také metodu rozdílu v rozdílech (*difference-in-differences*, DiD) v modernější a přesnější variantě. Modely DiD dále zpřesnily párováním podle individuálních charakteristik a podle trendů závislých proměnných před rokem 2022 na úrovni okresu, pohlaví, vzdělání a odvětví.

Identifikační strategie studie stojí na přirozeném experimentu. Autorky vycházejí ze statistik z roku 2021, podle kterých určují obvyklou míru zaměstnanosti ukrajinské diaspory. Používají tři varianty proměnné zásahu (*treatment*), z nichž každá má zachytit výrazný nárůst či pokles zaměstnanosti Ukrajinců v jednotlivých čtvrtletích roku 2022 ve srovnání s rokem 2021.

## Co z toho plyne

V rámci extenzivní marže nebyl zjištěn žádný ekonomicky významný dopad na míru zaměstnanosti, nezaměstnanosti ani ekonomické neaktivity českých občanů, a to bez ohledu na pohlaví nebo vzdělání. Podstatnou roli zde hrál mimořádně napjatý český trh práce s nejnižší nezaměstnaností v EU (2,22 %) a téměř 267 tisíci volnými pracovními místy (v prosinci 2021), spolu s dodatečnou poptávkou po zboží a službách.

V rámci intenzivní marže se příliv uprchlíků statisticky projevil v počtu hodin odpracovaných místními. Podle preferovaného modelu DiD(4) odpracují místní ženy na každé 1 % nárůstu zaměstnaných Ukrajinců o 0,14 až 0,17 hodiny týdně více, muži o 0,09 až 0,22 hodiny týdně více. Tento posun táhly především ženy se středním vzděláním v nejvíce zasažených odvětvích. Nárůst u žen byl výrazný také v odvětvích nejvíce zasažených příchodem uprchlíků (výroba, administrativa, služby). Vzdělané uprchlice kvůli jazykové nebo kvalifikační bariéře často nastupovaly do méně kvalifikovaných profesí, a tím doplňovaly místní pracovnice a zvyšovaly jejich pracovní vytížení.

V odvětvích s největší koncentrací uprchlíků (např. zpracovatelský průmysl, administrativa, stavebnictví) se objevil mírný pokles pravděpodobnosti zaměstnání u místních mužů, autorky ale kvůli menšímu vzorku upozorňují na nutnost opatrnosti. U pracovníků narozených v zahraničí, kteří v Česku žili už dříve, se ukázal mírný pokles zaměstnanosti a nárůst nezaměstnanosti.

## Přínos

Studie nevychází z big data v užším smyslu: jejím základem je výběrové šetření. Do sond jsme ji zařadili, protože ukazuje typickou práci s velkými propojenými soubory dat – statisíce pozorování, administrativní záznamy a strojové učení (Random Forest) použité k jejich propojení.

Studie kombinuje individuální data na mikroúrovni se čtvrtletními administrativními záznamy z velkých databází. Autorky ukazují, jak lze vyřešit problém ztráty unikátních identifikátorů osob: panelovou strukturu obnovily dvoustupňovým párováním, nejprve deterministicky podle neměnných charakteristik a poté pravděpodobnostně pomocí modelu Random Forest.

Omezení této studie (např. ztráta až 65 % pozorování při přísném párování v rozšířeních modelu DiD(3) nebo malé vzorky u cizinců) ukazují překážku, kterou by mohly překonat jen rozsáhlé administrativní databáze pokrývající celou populaci a propojené na úrovni jednotlivců.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- POSTEPSKA, A. a A. VOLOSHYNA, 2024. *The Effect of Ukrainian Refugees on the Local Labour Markets: The Case of Czechia*. IZA Discussion Paper č. 16965. Bonn: IZA. Dostupné z: <https://www.iza.org/publications/dp/16965/the-effect-of-ukrainian-refugees-on-the-local-labour-markets-the-case-of-czechia>

</details>
