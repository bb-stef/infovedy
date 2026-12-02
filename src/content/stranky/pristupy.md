---
title: Přehled literatury a základních přístupů
popis: Jak se k big data přistupuje v různých oborech a jaká literatura téma formuje.
autori: [Barbora]
stav: hotovo
---

Při rešerši jsme narazili na několik pohledů na big data. Píší o nich informatici, ekonomové, sociologové, filozofové, informační vědci i další odborníci. Každý obor se na ně dívá jinak a jednotlivé pohledy se navzájem doplňují a prolínají. Vybrali jsme pět z nich, od technického, který řeší, co big data jsou, po kritické a oborové, které si kladou otázky jako čí data to vlastně jsou nebo kdo se o ně stará.

## Technický přístup

Nejrozšířenější pohled chápe big data jako technický problém: dat je tolik, vznikají tak rychle a jsou tak různorodá, že je běžné nástroje nezvládnou. Z něj vychází model V, který podrobně popisujeme v úvodu. De Mauro, Greco a Grimaldi porovnali 15 formálních definic a sloučili je do jedné: big data jsou informační aktivum s vysokým objemem, rychlostí a různorodostí, které k přeměně na hodnotu potřebuje specifické technologie a analytické metody.[^demauro]

Kitchin dodává, že samotný objem big data nevymezuje. Obrovské soubory dat existují dávno, třeba ze sčítání lidu. Sčítání ale probíhá jednou za deset let, má pár desítek otázek a výsledky jsou hrubé. Big data naproti tomu vznikají nepřetržitě, snaží se zachytit celou populaci (*n = all*), jsou velmi podrobná a dají se propojovat a rozšiřovat.[^kitchin2014] Tento pohled převládá v informatice a managementu a ptá se hlavně na to, *jak* data zpracovat, méně už na to, co nám o světě říkají.

## Epistemologický přístup

Druhý pohled se ptá, jestli big data nemění samotný způsob, jak vědci dospívají k poznání. Jim Gray rozlišil čtyři paradigmata vědy: experimentální, teoretické, výpočetní a nově datově intenzivní.[^hey]

Nejdál šel Chris Anderson v článku „Konec teorie“. Podle něj při petabajtech dat stačí korelace, hypotézy a modely nejsou potřeba a data „mluví sama za sebe“.[^anderson] Podobně nadšeně mluví o big data jako o revoluci populární kniha Mayera-Schönbergera a Cukiera.[^mayer]

Rob Kitchin tento „nový empirismus“ odmítá a ukazuje, že stojí na čtyřech mylných předpokladech:[^kitchin2014]

- Big data nejsou úplná. I když se snaží zachytit celek, vždy jde o vzorek, který ovlivňuje technologie, platforma i regulace.
- Data nevznikají bez teorie. Systémy jsou navržené tak, aby zachytily určitý druh dat, a algoritmy vycházejí z vědeckého uvažování.
- Data za sebe nemluví. Interpretace je vždy zarámovaná a korelace mohou být náhodné. Kdo hledá všechny možné souvislosti (*data dredging*), najde i falešné.
- Bez znalosti kontextu to nejde. Fyzici, kteří modelují města a nečtou sociální vědy, docházejí ke zjednodušeným závěrům.

Jako realističtější cestu Kitchin popisuje vědu řízenou daty (*data-driven science*). Hypotézy v ní vznikají z dat, ale hledají se s oporou v existující teorii a pak se ověřují obvyklým deduktivním postupem. Pro sociální vědy navrhuje přístup, který si stále uvědomuje, kdo data vytvořil, proč a s jakými omezeními.[^kitchin2014]

## Výpočetní sociální vědy

Třetí pohled vidí v big data hlavně příležitost zkoumat lidské chování. Výpočetní sociální vědy (*computational social science*) slibují studie s větším záběrem a jemnějším rozlišením, které místo jednoho snímku společnosti sledují její vývoj v čase.[^lazer2009] Sem patří většina našich sond, například dojížďka v Brně nebo studie o tom, jak se AI objevuje na webu.

Matthew Salganik upozorňuje, že většina big data nevznikla pro výzkum. Jsou vedlejším produktem služeb firem a státní správy a výzkumníci je *přepoužívají*, podobně jako Marcel Duchamp udělal z nalezeného pisoáru umělecké dílo. Salganik proto rozlišuje data „nalezená“ (*readymades*) a data „na míru“ (*custommades*). I nalezená data ale někdo za nějakým účelem navrhl, a výzkumník by měl vědět kdo a proč.[^salganik]

Salganik popisuje deset vlastností big data. Pro výzkum jsou obvykle užitečné tři: data jsou velká, vznikají nepřetržitě (*always-on*) a jsou nereaktivní, takže lidé se nechovají jinak jen proto, že jsou sledováni. Problematických je sedm: data bývají neúplná, nepřístupná, nereprezentativní, v čase se mění (*drifting*), jsou zkreslená algoritmy, „špinavá“ a citlivá.[^salganik]

Jak to může dopadnout, ukazuje Google Flu Trends, se kterým pracujeme i ve workshopu. Služba měla podle vyhledávaných výrazů odhadovat šíření chřipky. V sezoně 2012/13 ale ukazovala víc než dvojnásobek návštěv lékaře oproti americkému úřadu CDC a od srpna 2011 nadhodnotila chřipku ve 100 ze 108 týdnů.[^lazer2014] Lazer a kol. vidí dvě příčiny. První nazývají pýchou velkých dat (*big data hubris*), tedy představou, že big data mohou tradiční sběr dat nahradit, a ne jen doplnit. Druhou je dynamika algoritmů: Google svůj vyhledávač neustále mění (jen v červnu a červenci 2012 ohlásil 86 změn), a tím mění i data, ze kterých odhady vycházely. Místo „revoluce velkých dat“ proto navrhují mluvit o „revoluci všech dat“, ve které se velká data kombinují s tradičními.[^lazer2014]

## Kritická studia dat

Čtvrtý pohled se neptá, co se dá z dat zjistit, ale jakou mají data moc a na koho dopadají. Výchozím textem je článek danah boyd[^boyd-jmeno] a Kate Crawford z roku 2012. Big data pro ně nejsou jen technologie a analýza, ale i *mytologie*: rozšířená víra, že velké soubory dat přinášejí vyšší formu poznání, která působí pravdivě, objektivně a přesně.[^boyd-def] Proti ní postavily šest provokací:[^boyd-provokace]

1. Big data mění definici poznání.
2. Nároky na objektivitu a přesnost jsou zavádějící.
3. Větší data nejsou vždy lepší data.
4. Vytržena z kontextu ztrácejí big data svůj význam.
5. To, že jsou data dostupná, neznamená, že je etické je použít.
6. Omezený přístup k big data vytváří nové digitální propasti.

Třetí provokaci ukazují na Twitteru. Média rády píší o milionech zkoumaných „lidí“, jenže uživatelé Twitteru nejsou všichni lidé a účet není totéž co uživatel. Někdo má účtů víc, jiný účet sdílí a část účtů jsou boti.[^boyd-vzorek] Šestá provokace míří na to, že k opravdu velkým datům ze sociálních sítí mají přístup hlavně samy firmy. Výzkumníci jsou odkázaní na to, co jim poskytnou nebo prodají.[^boyd-pristup]

Z těchto otázek vyrostl samostatný proud, kritická studia dat (*critical data studies*). Iliadis a Russo píší, že data nikdy nejsou „syrová“, ale vždy už nějak „uvařená“, tedy zpracovaná a zarámovaná.[^iliadis] Název oboru poprvé použili Dalton a Thatcher. Kitchin a Lauriault navrhli zkoumat *datové asambláže*, tedy všechny technologické, politické, sociální a ekonomické prvky, které ovlivňují, jak data vznikají a k čemu se používají.[^iliadis]

S tím souvisí etika. Mittelstadt a Floridi prošli odbornou literaturu a našli pět hlavních okruhů etických problémů: informovaný souhlas, soukromí (včetně anonymizace), vlastnictví dat, objektivitu poznání a propast mezi těmi, kdo mají prostředky big data analyzovat, a těmi, kdo je nemají. Zabývají se sice biomedicínou, ale tyto okruhy platí i jinde.[^mittelstadt] Na kritická studia dat navazují i naše anotace textů Hargittai a Dourishe.

## Informační věda a knihovnictví

Pátý pohled je nejblíž našemu oboru. Golub a Hansson připomínají, že data nejsou pro informační vědu nic nového. Knihovny odjakživa informační zdroje sbírají, uchovávají, organizují a zpřístupňují. Big data jsou z tohoto pohledu „prostě data, jen jich je hodně“.[^golub] Informační věda navíc nebere data jen jako výsledek výzkumu nebo surovinu pro statistiku, ale jako samostatný předmět zkoumání. Buckland je řadí k „informaci jako věci“, spolu s dokumenty.[^golub]

Podle Golub a Hanssona se big data v oboru projevují hlavně ve třech oblastech:[^golub]

- **Bibliometrie.** Statistické studium citací vychází od 60. let z Garfieldova Science Citation Index. S nástupem webu se rozšířilo o webometrii a altmetrii, která sleduje ohlasy publikací na sociálních sítích a blozích.
- **Sdílení dat.** Christine Borgman uvádí čtyři důvody, proč výzkumná data sdílet: aby šel výzkum zopakovat a ověřit, aby veřejnost viděla výsledky výzkumu placeného z veřejných peněz, aby se nad daty daly klást nové otázky a aby se posouval výzkum. Výzkumníci ale data často nesdílejí, mimo jiné proto, že nevědí, kdy jsou k tomu připravená.
- **Kurátorství dat.** Akademické knihovny stále častěji pomáhají se správou výzkumných dat. Využívají přitom to, co obor umí odjakživa: organizaci znalostí, metadata, tezaury a klasifikace. Podle Borgman na metadatech do velké míry závisí, jestli se data dají najít, sdílet a uchovat.

Na rozdíl od technického pohledu tu nejde o velikost dat, ale o to, jak jsou popsaná, kdo k nim má přístup a co se s nimi stane za deset let.

[^demauro]: DE MAURO, Andrea; Marco GRECO a Michele GRIMALDI. A formal definition of Big Data based on its essential features. *Library Review*. 2016, roč. 65, č. 3, s. 122–135. DOI: [10.1108/LR-06-2015-0061](https://doi.org/10.1108/LR-06-2015-0061). Shrnuto podle: GOLUB, Koraljka a Joacim HANSSON. (Big) Data in Library and Information Science: A Brief Overview of Some Important Problem Areas. *Journal of Universal Computer Science*. 2017, roč. 23, č. 11, s. 1101.

[^kitchin2014]: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1. DOI: [10.1177/2053951714528481](https://doi.org/10.1177/2053951714528481)

[^hey]: HEY, Tony; Stewart TANSLEY a Kristin TOLLE, ed. *The Fourth Paradigm: Data-Intensive Scientific Discovery*. Redmond: Microsoft Research, 2009. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^anderson]: ANDERSON, Chris. The End of Theory: The Data Deluge Makes the Scientific Method Obsolete. *Wired*. 23. 6. 2008. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^mayer]: MAYER-SCHÖNBERGER, Viktor a Kenneth CUKIER. *Big data: a revolution that will transform how we live, work, and think*. Boston: Houghton Mifflin Harcourt, 2013.

[^lazer2009]: LAZER, David a kol. Computational Social Science. *Science*. 2009, roč. 323, č. 5915, s. 721–723. Citováno podle: KITCHIN, Rob. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. 2014, roč. 1, č. 1.

[^salganik]: SALGANIK, Matthew J. *Bit by Bit: Social Research in the Digital Age*. Princeton: Princeton University Press, 2018, kap. 1.4, 2.2 a 2.3. Dostupné také z: <https://www.bitbybitbook.com>

[^lazer2014]: LAZER, David; Ryan KENNEDY; Gary KING a Alessandro VESPIGNANI. The Parable of Google Flu: Traps in Big Data Analysis. *Science*. 2014, roč. 343, č. 6176, s. 1203–1205. DOI: [10.1126/science.1248506](https://doi.org/10.1126/science.1248506)

[^boyd-jmeno]: Autorka své jméno záměrně píše malými písmeny. Proč, vysvětluje v textu: BOYD, danah. *on a name* [online]. Dostupné z: <https://www.danah.org/on-a-name/>

[^boyd-def]: BOYD, danah a Kate CRAWFORD. Critical Questions for Big Data: Provocations for a cultural, technological, and scholarly phenomenon. *Information, Communication & Society*. 2012, roč. 15, č. 5, s. 662–679. DOI: [10.1080/1369118X.2012.678878](https://doi.org/10.1080/1369118X.2012.678878), s. 663.

[^boyd-provokace]: Tamtéž, s. 665–673.

[^boyd-vzorek]: Tamtéž, s. 668–669.

[^boyd-pristup]: Tamtéž, s. 673–674.

[^iliadis]: ILIADIS, Andrew a Federica RUSSO. Critical data studies: An introduction. *Big Data & Society*. 2016, roč. 3, č. 2. DOI: [10.1177/2053951716674238](https://doi.org/10.1177/2053951716674238)

[^mittelstadt]: MITTELSTADT, Brent Daniel a Luciano FLORIDI. The Ethics of Big Data: Current and Foreseeable Issues in Biomedical Contexts. *Science and Engineering Ethics*. 2016, roč. 22, č. 2, s. 303–341. DOI: [10.1007/s11948-015-9652-2](https://doi.org/10.1007/s11948-015-9652-2)

[^golub]: GOLUB, Koraljka a Joacim HANSSON. (Big) Data in Library and Information Science: A Brief Overview of Some Important Problem Areas. *Journal of Universal Computer Science*. 2017, roč. 23, č. 11, s. 1098–1108. Dostupné z: <https://www.jucs.org/jucs_23_11/big_data_in_library/jucs_23_11_1098_1108_golub.pdf>. Myšlenky Christine Borgman citovány podle tohoto článku (s. 1102–1104).
