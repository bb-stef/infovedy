---
title: Přehled literatury a základních přístupů
popis: Jak se k big data přistupuje v různých oborech a jaká literatura téma formuje.
autori: [Barbora Štefkovič]
stav: hotovo
---

Při rešerši jsme narazili na několik pohledů na big data. Píší o nich informatici, ekonomové, sociologové, filozofové, informační vědci i další odborníci. Každý obor se na ně dívá jinak a jednotlivé pohledy se navzájem doplňují a prolínají. Vybrali jsme pět z nich, od technického, který řeší, co big data jsou, po kritické a oborové, které si kladou otázky jako čí data to vlastně jsou nebo kdo se o ně stará.

## Technický přístup

Nejrozšířenější pohled chápe big data jako technický problém: dat je tolik, vznikají tak rychle a jsou tak různorodá, že je běžné nástroje nezvládnou, a právě z něj vychází i model V, který podrobně popisujeme v úvodu. De Mauro, Greco a Grimaldi (2016, cit. podle Golub a Hansson 2017, s. 1101) porovnali 15 formálních definic a sloučili je do jedné: big data jsou informační aktivum s vysokým objemem, rychlostí a různorodostí, které k přeměně na hodnotu potřebuje specifické technologie a analytické metody.

Kitchin (2014) dodává, že samotný objem big data nevymezuje, protože obrovské soubory dat existují už dlouho, třeba ze sčítání lidu. Sčítání ale probíhá jednou za deset let, má pár desítek otázek a jeho výsledky jsou hrubé, kdežto big data vznikají nepřetržitě, snaží se zachytit celou populaci (*n = all*), jsou velmi podrobná a dají se dál propojovat a rozšiřovat. Tento pohled převládá v informatice a managementu a ptá se hlavně na to, *jak* data zpracovat, a méně už na to, co nám o světě vlastně říkají.

## Epistemologický přístup

Druhý pohled se ptá, jestli big data nemění samotný způsob, jakým vědci dospívají k poznání. Jim Gray rozlišil čtyři paradigmata vědy, a to experimentální, teoretické, výpočetní a nově datově intenzivní (Hey, Tansley a Tolle 2009, cit. podle Kitchin 2014).

Nejdál šel Chris Anderson (2008, cit. podle Kitchin 2014) v článku „Konec teorie“, podle kterého při petabajtech dat stačí korelace, hypotézy a modely nejsou potřeba a data „mluví sama za sebe“.

Rob Kitchin (2014) tento „nový empirismus“ odmítá a ukazuje, že stojí na čtyřech mylných předpokladech:

- Big data nejsou úplná. I když se snaží zachytit celek, vždy jde o vzorek, který ovlivňuje technologie, platforma i regulace.
- Data nevznikají bez teorie, protože systémy jsou navržené tak, aby zachytily určitý druh dat, a i algoritmy vycházejí z vědeckého uvažování.
- Data za sebe nemluví. Interpretace vždy vychází z nějakého úhlu pohledu a korelace mohou být náhodné, a kdo hledá všechny možné souvislosti (*data dredging*), najde i falešné.
- Bez znalosti souvislostí to nejde, a tak třeba fyzici, kteří modelují města a nečtou sociální vědy, docházejí ke zjednodušeným závěrům.

Jako realističtější cestu Kitchin popisuje vědu řízenou daty (*data-driven science*), ve které hypotézy vznikají z dat, ale hledají se s oporou v existující teorii a pak se ověřují obvyklým deduktivním postupem. Pro sociální vědy navrhuje přístup, který si stále uvědomuje, kdo data vytvořil, proč a s jakými omezeními (Kitchin 2014).

## Výpočetní sociální vědy

Třetí pohled vidí v big data hlavně příležitost zkoumat lidské chování. Výpočetní sociální vědy (*computational social science*) slibují studie s větším záběrem a podrobnějšími daty, které místo jednoho snímku společnosti sledují její vývoj v čase (Lazer a kol. 2009, cit. podle Kitchin 2014). A sem patří i většina našich sond, například dojížďka v Brně nebo studie o tom, jak se AI objevuje na webu.

Matthew Salganik (2018, kap. 1.4 a 2.2) upozorňuje, že většina big data nevznikla pro výzkum, ale jako vedlejší produkt služeb firem a státní správy, a výzkumníci je tak *přepoužívají*, podobně jako Marcel Duchamp udělal z nalezeného pisoáru umělecké dílo. Proto rozlišuje data „nalezená“ (*readymades*) a data „na míru“ (*custommades*). I nalezená data ale někdo za nějakým účelem navrhl a výzkumník by měl vědět kdo a proč.

Salganik popisuje deset vlastností big data, z nichž tři jsou pro výzkum obvykle užitečné: data jsou velká, vznikají nepřetržitě (*always-on*) a jsou nereaktivní, takže se lidé nechovají jinak jen proto, že jsou sledováni. Zbylých sedm je problematických: data bývají neúplná, nepřístupná, nereprezentativní, v čase se mění (*drifting*), jsou zkreslená algoritmy, „špinavá“ a citlivá (Salganik 2018, kap. 2.3).

Jak to může dopadnout, ukazuje Google Flu Trends, se kterým pracujeme i ve workshopu. Služba měla podle vyhledávaných výrazů odhadovat šíření chřipky, ale v sezoně 2012/13 ukazovala víc než dvojnásobný podíl návštěv lékaře s chřipkovým onemocněním, než odhadoval americký úřad CDC a od srpna 2011 nadhodnotila chřipku ve 100 ze 108 týdnů. Lazer a kol. (2014) vidí dvě příčiny. První nazývají pýchou velkých dat (*big data hubris*), tedy představou, že big data mohou tradiční sběr dat nahradit, a ne jen doplnit. Druhou je dynamika algoritmů, protože Google svůj vyhledávač neustále mění (jen v červnu a červenci 2012 ohlásil 86 změn), a tím mění i data, ze kterých odhady vycházely. Místo „revoluce velkých dat“ proto navrhují mluvit o „revoluci všech dat“, ve které se velká data kombinují s tradičními.

## Kritická studia dat

Čtvrtý pohled se ptá hlavně na to, jakou mají data moc a na koho dopadají. Výchozím textem je článek danah boyd[^boyd-jmeno] a Kate Crawford z roku 2012, pro které big data nejsou jen technologie a analýza, ale i *mytologie*, tedy rozšířená víra, že velké soubory dat přinášejí vyšší formu poznání, která působí pravdivě, objektivně a přesně (boyd a Crawford 2012, s. 663). Proti ní postavily šest provokací (tamtéž, s. 665–674):

1. Big data mění definici poznání.
2. Tvrzení o objektivitě a přesnosti jsou zavádějící.
3. Větší data nejsou vždy lepší data.
4. Vytržena z kontextu ztrácejí big data svůj význam.
5. To, že jsou data dostupná, neznamená, že je etické je použít.
6. Omezený přístup k big data vytváří nové digitální propasti.

Třetí provokaci ukazují na Twitteru: média ráda píší o milionech zkoumaných „lidí“, jenže uživatelé Twitteru nejsou totéž co všichni lidé a účet není totéž co uživatel, protože někdo má účtů víc, jiný účet sdílí a část účtů jsou boti (tamtéž, s. 668–669). Šestá provokace míří na to, že k opravdu velkým datům ze sociálních sítí mají přístup hlavně samy firmy a výzkumníci jsou odkázaní na to, co jim poskytnou nebo prodají (tamtéž, s. 673–674).

Z těchto otázek vyrostl samostatný proud, kritická studia dat (*critical data studies*). Iliadis a Russo (2016) píší, že data nikdy nejsou „syrová“, ale vždy už nějak „uvařená“, tedy zpracovaná a vyložená z určitého úhlu pohledu. Název oboru poprvé použili Dalton a Thatcher a dvojice Kitchin a Lauriault pak navrhla zkoumat *datové asambláže*, tedy všechny technologické, politické, sociální a ekonomické prvky, které ovlivňují, jak data vznikají a k čemu se používají (tamtéž).

S tím souvisí i etika. Mittelstadt a Floridi (2016) prošli odbornou literaturu a našli pět hlavních okruhů etických problémů: informovaný souhlas, soukromí (včetně anonymizace), vlastnictví dat, objektivitu poznání a propast mezi těmi, kdo mají prostředky big data analyzovat, a těmi, kdo je nemají. Zabývají se sice biomedicínou, ale tyto okruhy platí i jinde. Na kritická studia dat navazují také naše anotace textů Hargittai a Dourishe.

## Informační věda a knihovnictví

Pátý pohled je nejblíž našemu oboru. Golub a Hansson (2017, s. 1098) připomínají, že data nejsou pro informační vědu nic nového, protože knihovny odjakživa informační zdroje sbírají, uchovávají, organizují a zpřístupňují, a big data jsou z tohoto pohledu „prostě data, jen jich je hodně“ (tamtéž, s. 1101). Zároveň informační věda nebere data jen jako výsledek výzkumu nebo surovinu pro statistiku, ale jako samostatný předmět zkoumání, a Buckland (1991, cit. podle Golub a Hansson 2017, s. 1100) je spolu s dokumenty řadí k „informaci jako věci“.

Podle Golub a Hanssona (2017, s. 1101–1104) se big data v oboru projevují hlavně ve třech oblastech:

- **Bibliometrie.** Statistické studium citací vychází od 60. let z Garfieldova Science Citation Index a s nástupem webu se rozšířilo o webometrii a altmetrii, která sleduje ohlasy publikací na sociálních sítích a blozích.
- **Sdílení dat.** Christine Borgman (2012, cit. podle Golub a Hansson 2017, s. 1102) uvádí čtyři důvody, proč výzkumná data sdílet: aby šel výzkum zopakovat a ověřit, aby veřejnost viděla výsledky výzkumu placeného z veřejných peněz, aby se nad daty daly klást nové otázky a aby se posouval výzkum. Výzkumníci ale data často nesdílejí, mimo jiné proto, že je těžké poznat, kdy už jsou data ke sdílení připravená.
- **Kurátorství dat.** Akademické knihovny stále častěji pomáhají se správou výzkumných dat a využívají přitom to, co obor umí odjakživa: organizaci znalostí, metadata, tezaury a klasifikace. Podle Borgman (2015, cit. podle Golub a Hansson 2017, s. 1104) na metadatech do značné míry závisí, jestli se data dají najít, sdílet a uchovat.

Na rozdíl od technického pohledu tu nejde o velikost dat, ale o to, jak jsou popsaná, kdo k nim má přístup a co se s nimi stane za deset let.

## Shrnutí

Jednotlivé pohledy se od sebe liší hlavně tím, na co se ptají. Technický přístup řeší, jak velká a rychlá data zpracovat, epistemologický se ptá, jestli kvůli nim ještě potřebujeme teorii, a výpočetní sociální vědy v nich vidí nový zdroj poznatků o lidském chování, i když Google Flu Trends ukazuje, jak snadno se tu dá chybovat. Kritická studia dat a informační věda se naopak dívají spíš na to, odkud data pocházejí, komu patří a jak se o ně postarat. Z let vydání je vidět i vývoj debaty, od Andersonova článku z roku 2008 přes kritické otázky boyd a Crawford (2012) a Kitchinovu kritiku nového empirismu (2014) až po úvod do kritických studií dat (Iliadis a Russo 2016). A právě otázky, kdo data vytvořil, proč a co v nich chybí, se objevují i v našich sondách a ve workshopu.

<details class="zdroje-blok">
<summary>Použitá literatura</summary>

- ANDERSON, Chris, 2008. The End of Theory: The Data Deluge Makes the Scientific Method Obsolete. *Wired*. 23. 6. 2008. Citováno podle: Kitchin 2014.
- BORGMAN, Christine L., 2012. The Conundrum of Sharing Research Data. *Journal of the American Society for Information Science and Technology*. Roč. 63, č. 6, s. 1059–1078. Citováno podle: Golub a Hansson 2017.
- BORGMAN, Christine L., 2015. *Big Data, Little Data, No Data: Scholarship in the Networked World*. Cambridge: MIT Press. Citováno podle: Golub a Hansson 2017.
- BOYD, danah a Kate CRAWFORD, 2012. Critical Questions for Big Data: Provocations for a cultural, technological, and scholarly phenomenon. *Information, Communication & Society*. Roč. 15, č. 5, s. 662–679. DOI: [10.1080/1369118X.2012.678878](https://doi.org/10.1080/1369118X.2012.678878)
- BUCKLAND, Michael, 1991. *Information and Information Systems*. Westport: Praeger. Citováno podle: Golub a Hansson 2017.
- DE MAURO, Andrea, Marco GRECO a Michele GRIMALDI, 2016. A formal definition of Big Data based on its essential features. *Library Review*. Roč. 65, č. 3, s. 122–135. DOI: [10.1108/LR-06-2015-0061](https://doi.org/10.1108/LR-06-2015-0061). Citováno podle: Golub a Hansson 2017.
- GOLUB, Koraljka a Joacim HANSSON, 2017. (Big) Data in Library and Information Science: A Brief Overview of Some Important Problem Areas. *Journal of Universal Computer Science* [online]. Roč. 23, č. 11, s. 1098–1108 [cit. 2026-12-13]. DOI: [10.3217/jucs-023-11-1098](https://doi.org/10.3217/jucs-023-11-1098). Dostupné z: <https://www.jucs.org/jucs_23_11/big_data_in_library/jucs_23_11_1098_1108_golub.pdf>
- HEY, Tony, Stewart TANSLEY a Kristin TOLLE, ed., 2009. *The Fourth Paradigm: Data-Intensive Scientific Discovery*. Redmond: Microsoft Research. Citováno podle: Kitchin 2014.
- ILIADIS, Andrew a Federica RUSSO, 2016. Critical data studies: An introduction. *Big Data & Society*. Roč. 3, č. 2. DOI: [10.1177/2053951716674238](https://doi.org/10.1177/2053951716674238)
- KITCHIN, Rob, 2014. Big Data, new epistemologies and paradigm shifts. *Big Data & Society*. Roč. 1, č. 1. DOI: [10.1177/2053951714528481](https://doi.org/10.1177/2053951714528481)
- LAZER, David a kol., 2009. Computational Social Science. *Science*. Roč. 323, č. 5915, s. 721–723. Citováno podle: Kitchin 2014.
- LAZER, David, Ryan KENNEDY, Gary KING a Alessandro VESPIGNANI, 2014. The Parable of Google Flu: Traps in Big Data Analysis. *Science*. Roč. 343, č. 6176, s. 1203–1205. DOI: [10.1126/science.1248506](https://doi.org/10.1126/science.1248506)
- MITTELSTADT, Brent Daniel a Luciano FLORIDI, 2016. The Ethics of Big Data: Current and Foreseeable Issues in Biomedical Contexts. *Science and Engineering Ethics*. Roč. 22, č. 2, s. 303–341. DOI: [10.1007/s11948-015-9652-2](https://doi.org/10.1007/s11948-015-9652-2)
- SALGANIK, Matthew J., 2018. *Bit by Bit: Social Research in the Digital Age*. Princeton: Princeton University Press. Dostupné také z: <https://www.bitbybitbook.com>

</details>

[^boyd-jmeno]: Autorka své jméno záměrně píše malými písmeny. Proč, vysvětluje v textu: BOYD, danah, [b. r.]. *on a name* [online] [cit. 2026-12-13]. Dostupné z: <https://www.danah.org/on-a-name/>
