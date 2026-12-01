---
title: Přehled literatury a základních přístupů
popis: Jak se k big data přistupuje v různých oborech a jaká literatura téma formuje.
autori: [Barbora]
stav: koncept
---

Literatura o big data je rozsáhlá a roztříštěná. Píší o nich informatici, ekonomové, sociologové, filozofové i informační vědci a každý obor si klade jiné otázky. Pro přehlednost rozlišujeme pět základních přístupů – od technického pohledu, který řeší, *co* big data jsou, až po kritické a oborové pohledy, které se ptají, *čí* data to jsou a *kdo* se o ně stará. Přístupy se navzájem nevylučují; jde spíš o různé úhly pohledu na tentýž jev.

## 1. Technický a definiční přístup: co big data jsou

Nejstarší a nejrozšířenější přístup chápe big data jako technický problém: data jsou tak velká, rychlá a různorodá, že je běžné nástroje nezvládnou. Z něj vychází model V, který podrobně představujeme v úvodu.

De Mauro, Greco a Grimaldi porovnali 15 formálních definic a seskupili je do čtyř skupin podle toho, co zdůrazňují: informaci, technologii, metody a dopad. Výsledkem je syntetická definice, podle níž jsou big data informačním aktivem s vysokým objemem, rychlostí a různorodostí, které k přeměně na hodnotu vyžaduje specifické technologie a analytické metody.[^demauro]

Kitchin upozorňuje, že objem sám o sobě big data nevymezuje. Obrovské datové soubory existují dlouho – třeba sčítání lidu. Jenže sčítání probíhá jednou za deset let, klade pár desítek otázek a jeho výsledky jsou hrubé. Big data oproti tomu vznikají nepřetržitě, snaží se zachytit celou populaci (*n = all*), jsou jemně granulární, dají se propojovat přes společná pole a pružně rozšiřovat.[^kitchin2014]

Tento přístup převládá v informatice a managementu. Jeho slabinou je, že se ptá hlavně *jak* data zpracovat, a méně už *co* nám o světě říkají.

## 2. Epistemologický přístup: mění big data způsob poznávání?

Druhý přístup se ptá, zda big data nemění samotný způsob, jakým vědci získávají poznání. Jim Gray rozlišil čtyři paradigmata vědy: experimentální, teoretické, výpočetní a nově *datově intenzivní*, založené na průzkumu velkých dat.[^hey]

Nejradikálnější podobu tohoto názoru formuloval Chris Anderson v článku s výmluvným názvem „Konec teorie“: při petabajtech dat prý stačí korelace, hypotézy a modely nejsou potřeba a data „mluví sama za sebe“.[^anderson] Podobně populárně laděná kniha Mayera-Schönbergera a Cukiera mluví o big data jako o revoluci, která změní, jak žijeme, pracujeme a myslíme.[^mayer]

Rob Kitchin tento „nový empirismus“ podrobně kritizuje. Ukazuje, že stojí na čtyřech mylných předpokladech:[^kitchin2014]

- **Data nejsou úplná.** I když se big data snaží zachytit celek, vždy jsou reprezentací a vzorkem, který tvaruje technologie, platforma a regulace.
- **Data nevznikají bez teorie.** Systémy jsou navrženy tak, aby zachytily určitý druh dat, a algoritmy vycházejí z vědeckého uvažování.
- **Data nemluví sama za sebe.** Interpretace je vždy zarámovaná a korelace mohou být náhodné. Hledání všech možných souvislostí (*data dredging*) vede k falešným závěrům.
- **Bez znalosti kontextu to nejde.** Fyzici, kteří modelují města bez znalosti sociálních věd, dospívají k redukcionistickým závěrům.

Jako realističtější alternativu Kitchin popisuje *vědu řízenou daty* (*data-driven science*): hypotézy se rodí z dat, ale jejich hledání je vedeno existující teorií a pak se ověřují tradičním deduktivním postupem. Pro sociální vědy navrhuje „situovanou a reflexivní“ epistemologii, která si je vědoma toho, kdo data vytvořil, za jakým účelem a s jakými omezeními.[^kitchin2014]

## 3. Výpočetní sociální vědy: big data jako nový zdroj poznání o společnosti

Třetí přístup vidí v big data především příležitost pro výzkum lidského chování. Výpočetní sociální vědy (*computational social science*) slibují studie s větším záběrem, jemnějším rozlišením a v reálném čase – místo statických snímků společnosti její dynamický vývoj.[^lazer2009] Na tento přístup navazuje většina našich sond: dojížďka v Brně, rozložení obyvatel podle mobilních dat nebo studie o tom, jak se AI objevuje na webu.

Matthew Salganik k tomu přidává užitečné rozlišení. Většina big data nebyla vytvořena pro výzkum – vznikla jako vedlejší produkt služeb firem a správy státu. Výzkumníci je *přepoužívají*, podobně jako Marcel Duchamp přeměnil nalezený pisoár v umělecké dílo. Salganik proto mluví o datech „nalezených“ (*readymades*) a „na míru vytvořených“ (*custommades*). I nalezená data ale někdo navrhl za nějakým účelem, a výzkumník by proto měl rozumět tomu, kdo a proč je vytvořil.[^salganik]

Salganik popisuje deset charakteristik big data a dělí je na dvě skupiny:[^salganik]

- **obecně užitečné pro výzkum:** velká, stále zapnutá (*always-on*) a nereaktivní – lidé se nechovají jinak proto, že jsou sledováni;
- **obecně problematické:** neúplná, nepřístupná, nereprezentativní, proměnlivá v čase (*drifting*), algoritmicky zkreslená, „špinavá“ a citlivá.

Na rizika upozorňuje známý případ Google Flu Trends, který rozebíráme i ve workshopu. Služba měla podle vyhledávaných výrazů odhadovat šíření chřipky, ale v sezoně 2012/13 předpovídala více než dvojnásobek návštěv lékaře oproti údajům amerického úřadu CDC. Od srpna 2011 nadhodnocovala výskyt chřipky ve 100 ze 108 týdnů. Lazer a kol. pojmenovali dvě pasti:[^lazer2014]

- **pýcha velkých dat** (*big data hubris*) – předpoklad, že big data mohou tradiční sběr a analýzu dat nahradit, a ne jen doplnit;
- **dynamika algoritmů** – Google svůj vyhledávač neustále upravuje (jen v červnu a červenci 2012 ohlásil 86 změn), a tím mění i data, ze kterých odhady vycházely.

Autoři proto navrhují mluvit spíš o „revoluci všech dat“: kombinovat velká data s tradičními „malými“ daty a dbát na transparentnost a replikovatelnost.[^lazer2014]

## 4. Kritická studia dat: čí data a s jakými důsledky

Čtvrtý přístup se neptá, co se dá z dat zjistit, ale jakou mají data moc a koho ovlivňují. Za jeho základní text se považuje článek danah boyd a Kate Crawford z roku 2012. Autorky chápou big data jako kulturní, technologický a vědecký fenomén, který stojí na souhře technologie, analýzy a *mytologie* – rozšířené víry, že velké soubory dat nabízejí vyšší formu inteligence a poznání, obestřenou aurou pravdy, objektivity a přesnosti.[^boyd-def] Formulovaly šest provokací:[^boyd-provokace]

1. Big data mění definici poznání.
2. Nároky na objektivitu a přesnost jsou zavádějící.
3. Větší data nejsou vždy lepší data.
4. Vytržena z kontextu ztrácejí big data svůj význam.
5. To, že jsou data dostupná, neznamená, že je etické je použít.
6. Omezený přístup k big data vytváří nové digitální propasti.

Třetí provokaci autorky ilustrují na Twitteru: veřejná debata o výzkumech často zdůrazňuje miliony zkoumaných „lidí“, jenže uživatelé Twitteru nejsou totéž co „všichni lidé“ a ani účty nejsou totéž co uživatelé – někdo má účtů víc, jiný účet sdílí a část účtů jsou boti.[^boyd-vzorek] Šestá provokace upozorňuje, že k opravdu velkým datům ze sociálních sítí mají přístup hlavně samotné firmy. Výzkumníci tak závisejí na tom, jaká data jim firmy poskytnou nebo prodají, a vzniká nerovnost mezi těmi, kdo přístup mají, a těmi, kdo ho nemají.[^boyd-pristup]

Na tyto otázky navázal samostatný proud nazvaný *kritická studia dat* (*critical data studies*). Iliadis a Russo jej popisují jako obor, který odmítá chápat big data jako neutrální vědecký jev. Data podle nich nikdy nejsou „syrová“, vždy už jsou „uvařená“ – zpracovaná a zarámovaná.[^iliadis] Název oboru poprvé výslovně použili Dalton a Thatcher. Kitchin a Lauriault navrhli, aby obor zkoumal *datové asambláže*: celý soubor technologických, politických, sociálních a ekonomických prvků, které určují, jak data vznikají, kolují a používají se.[^iliadis]

S kritickým přístupem úzce souvisí etika. Mittelstadt a Floridi na základě rozboru odborné literatury vymezili pět hlavních oblastí etických problémů: informovaný souhlas, soukromí (včetně anonymizace a ochrany dat), vlastnictví dat, epistemologii a objektivitu a „propasti big data“ mezi těmi, kdo mají prostředky velká data analyzovat, a těmi, kdo je nemají. Jejich studie se zaměřuje na biomedicínu, kde jsou data obzvlášť citlivá, ale vymezené oblasti platí obecně.[^mittelstadt]

Do tohoto přístupu patří i dva z našich anotovaných textů: Hargittai ukazuje, že data ze sociálních sítí nejsou reprezentativním vzorkem společnosti, a Dourish upozorňuje na neprůhlednost algoritmů.

## 5. Informační věda a knihovnictví: data jako předmět péče

Pro náš obor je klíčový pátý přístup. Golub a Hansson připomínají, že data nejsou pro informační vědu a knihovnictví nic nového. Knihovny se odjakživa zabývají sběrem, uchováváním, organizací, ochranou a zpřístupňováním informačních zdrojů. Big data jsou z tohoto pohledu jen kvantitativním rozšířením dobře známého předmětu studia – „jsou to prostě data, jen jich je hodně“.[^golub] Na rozdíl od většiny oborů přitom informační věda nechápe data jen jako výsledek výzkumu nebo surovinu pro statistiku, ale jako samostatný předmět zkoumání. Buckland je například řadí k „informaci jako věci“ spolu s dokumenty a zaznamenaným poznáním.[^golub]

Golub a Hansson vymezují tři oblasti, kde se big data v informační vědě projevují nejvíc:[^golub]

- **Bibliometrie.** Statistické studium citací a vědeckého výkonu, které od 60. let vychází z Garfieldova Science Citation Index. S nástupem sítě se rozšířilo o webometrii, informetrii a altmetrii, která sleduje ohlasy publikací na sociálních sítích a blozích.
- **Sdílení dat.** Christine Borgman uvádí čtyři důvody, proč výzkumná data sdílet: aby bylo možné výzkum zopakovat a ověřit, aby veřejnost měla přístup k výsledkům výzkumu financovaného z veřejných peněz, aby se nad existujícími daty daly klást nové otázky a aby se posouval výzkum a inovace. V praxi ale výzkumníci data často nesdílejí, mimo jiné proto, že nevědí, kdy jsou data připravená ke sdílení.
- **Kurátorství dat.** Akademické knihovny stále častěji poskytují služby pro správu výzkumných dat. Uplatňuje se v nich tradiční know-how oboru: organizace znalostí, metadatové standardy, tezaury a klasifikace. Standardizovaná metadata mají podle Borgman zásadní vliv na to, zda lze data vůbec najít, vyměňovat a dlouhodobě uchovávat.

Tento přístup je protiváhou technického pohledu: nezajímá ho jen velikost dat, ale jejich životní cyklus, popis, dostupnost a uživatelé. Právě zde může informační věda k debatě o big data přispět nejvíc.

## Shrnutí

| Přístup | Hlavní otázka | Typičtí autoři | V našem materiálu |
| --- | --- | --- | --- |
| technický a definiční | Co big data jsou a jak je zpracovat? | De Mauro a kol., NIST, McAfee a Brynjolfsson | úvod, model V |
| epistemologický | Mění big data způsob poznávání? | Anderson, Kitchin | workshop: víc dat = víc poznání? |
| výpočetní sociální vědy | Co se z big data dozvíme o společnosti? | Lazer a kol., Salganik | sondy, hádanka Google Flu Trends |
| kritická studia dat | Čí jsou data a jakou mají moc? | boyd a Crawford, Iliadis a Russo, Mittelstadt a Floridi | anotace Hargittai, Dourish, Bender |
| informační věda | Jak data popsat, sdílet a uchovat? | Golub a Hansson, Borgman | anotace, úvod |

[^demauro]: DE MAURO, Andrea; Marco GRECO a Michele GRIMALDI. A formal definition of Big Data based on its essential features. *Library Review*. 2016, roč. 65, č. 3, s. 122–135. DOI: [10.1108/LR-06-2015-0061](https://doi.org/10.1108/LR-06-2015-0061). Shrnuto podle: GOLUB, Koraljka a Joacim HANSSON. (Big) Data in Library and Information Science: A Brief Overview of Some Important Problem Areas. *Journal of Universal Computer Science*. 2017, roč. 23, č. 11, s. 1101.

[^kitchin2014]: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1. DOI: [10.1177/2053951714528481](https://doi.org/10.1177/2053951714528481)

[^hey]: HEY, Tony; Stewart TANSLEY a Kristin TOLLE, ed. *The Fourth Paradigm: Data-Intensive Scientific Discovery*. Redmond: Microsoft Research, 2009. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^anderson]: ANDERSON, Chris. The End of Theory: The Data Deluge Makes the Scientific Method Obsolete. *Wired*. 23. 6. 2008. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^mayer]: MAYER-SCHÖNBERGER, Viktor a Kenneth CUKIER. *Big data: a revolution that will transform how we live, work, and think*. Boston: Houghton Mifflin Harcourt, 2013.

[^lazer2009]: LAZER, David a kol. Computational Social Science. *Science*. 2009, roč. 323, č. 5915, s. 721–723. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^salganik]: SALGANIK, Matthew J. *Bit by Bit: Social Research in the Digital Age*. Princeton: Princeton University Press, 2018, kap. 1.4, 2.2 a 2.3. Dostupné také z: <https://www.bitbybitbook.com>

[^lazer2014]: LAZER, David; Ryan KENNEDY; Gary KING a Alessandro VESPIGNANI. The Parable of Google Flu: Traps in Big Data Analysis. *Science*. 2014, roč. 343, č. 6176, s. 1203–1205. DOI: [10.1126/science.1248506](https://doi.org/10.1126/science.1248506)

[^boyd-def]: BOYD, danah a Kate CRAWFORD. Critical Questions for Big Data: Provocations for a cultural, technological, and scholarly phenomenon. *Information, Communication & Society*. 2012, roč. 15, č. 5, s. 662–679. DOI: [10.1080/1369118X.2012.678878](https://doi.org/10.1080/1369118X.2012.678878), s. 663.

[^boyd-provokace]: Tamtéž, s. 665–673.

[^boyd-vzorek]: Tamtéž, s. 668–669.

[^boyd-pristup]: Tamtéž, s. 673–674.

[^iliadis]: ILIADIS, Andrew a Federica RUSSO. Critical data studies: An introduction. *Big Data & Society*. 2016, roč. 3, č. 2. DOI: [10.1177/2053951716674238](https://doi.org/10.1177/2053951716674238)

[^mittelstadt]: MITTELSTADT, Brent Daniel a Luciano FLORIDI. The Ethics of Big Data: Current and Foreseeable Issues in Biomedical Contexts. *Science and Engineering Ethics*. 2016, roč. 22, č. 2, s. 303–341. DOI: [10.1007/s11948-015-9652-2](https://doi.org/10.1007/s11948-015-9652-2)

[^golub]: GOLUB, Koraljka a Joacim HANSSON. (Big) Data in Library and Information Science: A Brief Overview of Some Important Problem Areas. *Journal of Universal Computer Science*. 2017, roč. 23, č. 11, s. 1098–1108. Dostupné z: <https://www.jucs.org/jucs_23_11/big_data_in_library/jucs_23_11_1098_1108_golub.pdf>. Myšlenky Christine Borgman citovány podle tohoto článku (s. 1102–1104).
