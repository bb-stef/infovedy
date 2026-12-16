---
title: Úvod do tématu
popis: Co jsou big data, jak se vymezují a co se v rámci tématu zkoumá.
autori: [Blanka Vintrová]
stav: koncept
---

<!-- Text autorky z dokumentu „Big data doplněno“ (16. 12. 2026) s úpravami, které autorka schválila v dokumentu „Big data – návrhy úprav“. Jiné změny bez jejího souhlasu nedělat. -->

**Související termíny:** data science (datová věda), data mining (hledání vztahů a vzorců v datech), machine learning (strojové učení), data-driven decision making (rozhodování založené na datech), data analytics (datová analytika).

## Vymezení pojmu

Pro termín big data neexistuje jedna společná definice. O tom, zda se již jedná o big data (velká data), nebo ne, se můžeme rozhodovat na základě charakteristik, které jsou pro tuto problematiku společné, a to napříč zdroji, které se velkými daty zabývají.

Obecně jsou pojmem big data označovány soubory dat, jejichž velikost, složitost a rychlost generování přesahují možnosti běžných softwarových nástrojů a relačních databází pro jejich efektivní ukládání, správu i analýzu v rozumném čase a s přijatelnými náklady (Fishleigh 2014). Jinými slovy se tedy jedná o druh dat, který neumíme zpracovat v přiměřeném čase a za vynaložení rozumných sil a prostředků (Černý 2013).

Chápání toho, co big data jsou a co naopak nejsou, se historicky vyvíjelo v závislosti na vývoji informačních technologií. Jako příklad nám může posloužit původní vymezení problému velkých dat, které ve své práci popsali Michael Cox a David Ellsworth, pro které problém velkých dat znamenal, že velikost datové sady překročila kapacitu hlavní operační paměti a také kapacitu lokálních či vzdálených disků (Cox a Ellsworth 1997).

V současné době se při zpracování velkých dat běžně pracuje s objemy dosahujícími terabajtů, petabajtů či ještě vyšších řádů. Do éry zettabajtů (10<sup>21</sup> B) se podle analýz společnosti Cisco dostal svět v roce 2016 (Wu, Buyya a Ramamohanarao 2016). Samotná velikost dat ale není jediným kritériem pro to, abychom datový soubor mohli označit za big data.

## Model 3V

Velká data byla původně definována a spojována se třemi základními koncepty, které tvoří **objem (Volume)**, **rychlost (Velocity)** a **různorodost (Variety)** (McAfee a Brynjolfsson 2012). Tyto tři koncepty byly později rozšířeny ještě o věrohodnost (Veracity) a hodnotu či užitečnost informací, které data nesou (Value).

**Volume (objem)** označuje množství shromažďovaných, uchovávaných a zpracovávaných dat. Velký objem dat přináší zvýšené nároky na jejich uložení, správu a analýzu. Proto může vyžadovat využití speciálních technologií nebo distribuovaného zpracování. Zároveň ale v tuto chvíli neexistuje jasně stanovená hranice velikosti datového souboru, od které bychom jej už mohli označit za big data. Její posouzení závisí na možnostech zpracování a dostupných technologiích.

Další charakteristikou velkých dat je podle modelu 3V **Velocity.** Ta představuje rychlost generování dat, jejich přenášení a analýzy, a schopnost systémů reagovat na podněty v téměř reálném čase. V tomto kontextu se často používá termín fast data (Wu, Buyya a Ramamohanarao 2016).

Důležitou součástí Velocity je rychlost příchozího datového toku, tedy množství přicházejících dat za určitý čas. Rychlost datového toku ovlivňuje nároky na přenos, ukládání a zpracování dat.

Data mohou vznikat:

- kontinuálně v reálném čase – data vznikají nepřetržitě každou vteřinu (např. elektroměr, senzor, GPS poloha telefonu)
- sporadicky v reálném čase – vteřinu po vteřině, ale nárazově podle událostí (kliknutí na webu, nákup kartou atd.)

<!-- oddělení dvou samostatných výčtů -->

- rozhodujeme se, zda chceme data zpracovat ihned – real time
  - ve chvíli, kdy informace okamžitě ztratí svou hodnotu, nebo musíme na zjištění okamžitě reagovat – tzv. fast data – např. bankovní systémy a odhalování platebních podvodů
- data nám stačí zpracovat později dávkově (batch)
  - stačí nám např. souhrn za den, hodinu, měsíc atd.
  - dávkově zpracovaná data poskytují často spolehlivý a metodicky vyčištěný celek, proto mohou mnohdy sloužit pro koncepční a politická rozhodnutí (Buyya, Calheiros a Dastjerdi 2016).

**Variety**

Označuje rozmanitost typů, formátů a struktur dat. Existují datové formáty a struktury, které jsou vzájemně nekompatibilní a nekonzistentní (Wu, Buyya a Ramamohanarao 2016).

Rozlišovat můžeme mezi:

- daty strukturovanými
  - mají předem definovanou strukturu – např. výpůjční záznamy v knihovně.
- daty polostrukturovanými
  - mají organizační prvky, ale nemají danou pevnou tabulkovou strukturu, například JSON, XML formáty
- daty nestrukturovanými
  - jednotnou datovou strukturu nemají stanovenou předem – např. volný text, fotografie, videa
  - tato jejich vlastnost zásadně ztěžuje jejich strojové procházení a výpočty.

Různorodost dat nespočívá pouze v mnoha typech dat, ale také v různorodosti oblastí a zdrojů, ze kterých data pochází (NIST Big Data Public Working Group 2015). Různorodost není vlastností typickou pouze pro big data. V kontextu zpracování velkého množství dat jsou taková data náročná na zpracování, a to zejména pro počítačové vědce, kteří byli historicky zvyklí pracovat výhradně s relačními tabulkami (Kitchin a McArdle 2016).

## Další charakteristiky velkých dat

S rozvojem technologií a objevováním potenciálu a zvyšujícího se využití velkých dat se v odborné literatuře začaly objevovat další atributy big data vyjadřující jejich kvalitu, proměnlivost, technologické nároky na zpracování nebo možnosti praktického využití. Původní model 3V (volume, velocity, variety) tak byl s přihlédnutím k těmto vlastnostem všemožně rozšiřován.

Konkrétním příkladem takového posunu může být model 5V, který k původnímu 3V modelu přidává Veracity a Value. K rozšiřování původního modelu přispěla také společnost IBM, která začala zdůrazňovat věrohodnost (veracity) a následně hodnotu (value) dat. Obě tyto charakteristiky sice nejsou specifické pouze pro big data, jsou však klíčové pro jejich úspěšné zavedení a využití v praxi (Geerts a O’Leary 2022).

**Veracity** – důvěryhodnost, pravdivost – tedy spolehlivost a kvalita dat (Cappa a kol. 2021). Zatímco pod vysokou veracity si můžeme představit vysoce spolehlivý datový zdroj podložený silnými pravidly integrity nebo důkladným čištěním (například ERP a účetní systémy), nízká veracity označuje data, která byla zpracována ne zcela transparentním způsobem, či data pocházející z nespolehlivého zdroje (Geerts a O’Leary 2022).

Pokud se pracuje s rychlými daty, snaží se společnosti zajistit jejich věrohodnost již na začátku. Jinak je spíše typické, že se nejprve buduje celkový objem sbíraných dat a až dodatečně se přidává různorodost a věrohodnost, aby vytvořené datové sady poskytovaly jednotný a spolehlivý pohled. Pokud data nejsou přesná a spolehlivá, mohou jejich uživatelé pochybovat o tom, zda jsou vzorce v nich nalezené skutečné. Cíloví uživatelé taková data pravděpodobně neuchovají ani nevyužijí, případně je tato data mohou dovést k chybným závěrům. Existují obory, ve kterých není situace s velkým objemem rychlých a různorodých, avšak nespolehlivých dat dlouhodobě udržitelná. Mezi jejich typické představitele patří finance a účetnictví (Geerts a O’Leary 2022).

**Value** – představuje výsledek a přínos, kterého chce organizace prostřednictvím implementace velkých dat dosáhnout. Pro měření hodnoty neexistuje univerzálně platný způsob, protože vždy závisí na konkrétním uživateli a účelu. Hodnotu nepřináší samotná technologie a pouhé ukládání dat. Tu přináší až jejich skutečné využití a analytická práce podpořená financováním, odbornými znalostmi, podporou vedení a firemní kulturou. Na hodnotu lze nahlížet z několika perspektiv, například z pohledu rozhodování, řízení rizik, veřejné politiky či nákupu, prodeje a licencování dat (Geerts a O’Leary 2022).

V odborné literatuře se lze setkat i s dalšími charakteristikami, mezi ně patří například:

- Variability – význam a struktura dat se mění v čase a v různých kontextech (Kitchin a McArdle 2016)
- Visibility – znalost kontextu a celkového obrazu dat poskytuje zpětný pohled (hindsight), porozumění problému (insight) a předpověď (foresight).
- Validity – statistická a logická správnost sběru dat a inferenčních modelů bez zkreslení
- Verdict – konečné rozhodnutí nebo volba, která má být provedena vedením na základě datové inteligence (Wu, Buyya a Ramamohanarao 2016)

## K čemu jsou big data užitečná a jak se využívají v praxi?

Práce s velkými daty zahrnuje jejich získávání, ukládání, propojování, analýzu a pochopení. Konečným cílem ale není samotné zpracování dat. Jejich přínos spočívá především v možnosti nalézat souvislosti a vzorce, získávat nové poznatky o zkoumaných jevech a používat je při rozhodování. Analýza velkých dat může organizacím pomáhat předvídat budoucí vývoj, zefektivňovat procesy, automatizovat činnosti a přizpůsobovat služby potřebám uživatelů (Gandomi a Haider 2015).

V komerčním sektoru nacházejí big data uplatnění ve finančnictví, v marketingu a průmyslu. Finanční instituce mohou prostřednictvím analýzy rozsáhlého množství transakcí identifikovat neobvyklé vzorce chování, které mohou značit podvodné jednání. V marketingu pak díky analýze zákaznických interakcí zjistíme preference zákazníků a můžeme vytvářet personalizovaná doporučení. Na výrobních linkách je možné používat data ze senzorů a předvídat tak poruchy zařízení či zefektivnit jejich údržbu.

Ve zdravotnictví mohou být big data využívána k předpovídání šíření epidemií, odhadu množství přijímaných pacientů nebo pro vyhodnocování pravděpodobné úspěšnosti léčby. V České republice využívá rozsáhlé zdravotnické a demografické údaje Ústav zdravotnických informací a statistiky ČR, který poskytuje datovou podporu pro predikci potřeb sociálních a sociálně zdravotních služeb. Zaměřuje se především na oblasti, ve kterých lze v následujících letech očekávat kvůli stárnutí populace rostoucí nároky na péči (Ústav zdravotnických informací a statistiky ČR [b. r.]).

Ve veřejné správě může analýza velkých dat přispívat k efektivnějšímu plánování dopravy, rozvoji infrastruktury města nebo k ochraně životního prostředí. Jednou z možností využití velkých dat jsou tzv. digitální dvojčata, která umožňují díky propojení dat z různých zdrojů modelovat skutečné prostředí a simulovat dopady plánovaných změn (European Commission [b. r.]). Příkladem využití tohoto typu analýzy v České republice je město Plzeň, která své digitální dvojče využívá pro simulaci dopravních omezení a vyhodnocování hlukového zatížení (Správa informačních technologií města Plzně [b. r.]). Brno připravuje digitální dvojče, které má využívat například data ze senzorové sítě vyhodnocující kvalitu ovzduší ve městě (*Roční měření kvality ovzduší…* 2026).

Zajímavou ukázkou využití otevřených dat může být projekt Brno 2000, který propojuje data z různých zdrojů, vizualizuje je a spojuje do interaktivní mapy, ve které mohou uživatelé sledovat aktuální polohy vozidel MHD, dopravní omezení, kvalitu ovzduší, plánované stavby nebo v zimě provoz veřejných kluzišť. Tento projekt je příkladem využití veřejně dostupných dat k vytvoření informační služby usnadňující občanům orientaci v aktuálním dění ve městě (Kubásek [b. r.]).

## Limity a rizika používání big data

Big data a jejich analýza přináší spoustu příležitostí, nejsou s nimi ale spojena jen pozitiva: nesou také omezení a rizika. Samotný velký objem dat nepřináší zároveň kvalitu nebo spolehlivost získaných výsledků. Příkladem tohoto tvrzení může být projekt Google Flu Trends, který se pokoušel předpovídat výskyt chřipky na základě internetového vyhledávání. V roce 2013 ale výrazně nadhodnotil počet návštěv lékařů souvisejících s chřipkovým onemocněním. Tento případ ukazuje, že pokud analytický model dostatečně nezohledňuje charakter a omezení použitých dat, nemusí spolehlivé výsledky poskytovat ani rozsáhlý datový soubor (Lazer a kol. 2014).

Dalším problémem může být zkreslení výsledků analýzy. V roce 2019 vědci upozornili na nedostatky algoritmu využívaného ve zdravotnictví v USA. Tento algoritmus měl identifikovat pacienty vyžadující zvýšenou zdravotní péči. Při vyhodnocování zdravotního stavu ale vycházel z předpokládaných nákladů na léčbu. Výdaje na zdravotní péči ale nemusí odpovídat skutečným potřebám pacientů, a tak u některých skupin docházelo k podhodnocování potřeb. Výsledky proto mohly ovlivnit rozhodování o poskytované péči (Obermeyer a kol. 2019).

Další limitací je ochrana soukromí. Výzkum publikovaný v roce 2013 ukázal, že v rozsáhlém souboru anonymizovaných údajů o pohybu 1,5 milionu osob stačily čtyři údaje k tomu, aby bylo rozlišeno 95 % ze sledovaných osob. Tento výzkum ukazuje, že odstranění přímých identifikačních údajů nemusí být vždy dostačující pro to, aby zajistilo jednotlivcům anonymitu. Při zpracování osobních údajů je obzvláště důležité dodržovat aktuálně platné právní předpisy, jako je obecné nařízení o ochraně osobních údajů (GDPR) (de Montjoye a kol. 2013).

<details class="zdroje-blok">
<summary>Zdroje</summary>

- BUYYA, Rajkumar, Rodrigo N. CALHEIROS a Amir Vahid DASTJERDI, ed., 2016. *Big Data: Principles and Paradigms* [online]. Cambridge, MA: Elsevier. ISBN 978-0-12-805394-2. Dostupné z: <https://research.ebsco.com/plink/5a50e943-4e77-32b7-9e0e-9d554c1741cc>
- CAPPA, Francesco, Raffaele ORIANI, Enzo PERUFFO a Ian MCCARTHY, 2021. Big Data for Creating and Capturing Value in the Digitalized Environment: Unpacking the Effects of Volume, Variety, and Veracity on Firm Performance. *Journal of Product Innovation Management*. Roč. 38, č. 1, s. 49–67. ISSN 0737-6782. DOI: [10.1111/jpim.12545](https://doi.org/10.1111/jpim.12545)
- COX, Michael a David ELLSWORTH, 1997. Application-controlled demand paging for out-of-core visualization. In: *Proceedings. Visualization '97*. IEEE, s. 235–244. DOI: [10.1109/VISUAL.1997.663888](https://doi.org/10.1109/VISUAL.1997.663888)
- ČERNÝ, Michal, 2013. Big data a jejich možnosti v kontextu knihoven. *Knihovna* [online]. Roč. 24, č. 1, s. 104–111 [cit. 2026-12-16]. ISSN 1801-3252. Dostupné z: <https://wayback.webarchiv.cz/wayback/20201220135036/http://oldknihovna.nkp.cz/knihovna131/131104.htm>
- EUROPEAN COMMISSION, [b. r.]. AI tools for Cities. In: *Shaping Europe’s digital future* [online] [cit. 2026-12-16]. Dostupné z: <https://digital-strategy.ec.europa.eu/en/factpages/ai-tools-cities>
- FISHLEIGH, Jackie, 2014. A Non-Technical Journey into the World of Big Data: an Introduction. *Legal Information Management*. Cambridge University Press. Roč. 14, č. 2, s. 149–151. ISSN 1472-6696. DOI: [10.1017/S1472669614000358](https://doi.org/10.1017/S1472669614000358)
- GANDOMI, Amir a Murtaza HAIDER, 2015. Beyond the hype: Big data concepts, methods, and analytics. *International Journal of Information Management*. Roč. 35, č. 2, s. 137–144. ISSN 0268-4012. DOI: [10.1016/j.ijinfomgt.2014.10.007](https://doi.org/10.1016/j.ijinfomgt.2014.10.007)
- GEERTS, Guido L. a Daniel E. O’LEARY, 2022. V-Matrix: A wave theory of value creation for big data. *International Journal of Accounting Information Systems*. Roč. 47. ISSN 1467-0895. DOI: [10.1016/j.accinf.2022.100575](https://doi.org/10.1016/j.accinf.2022.100575)
- KITCHIN, Rob a Gavin MCARDLE, 2016. What makes Big Data, Big Data? Exploring the ontological characteristics of 26 datasets. *Big Data & Society*. SAGE Publications Ltd. Roč. 3, č. 1. ISSN 2053-9517. DOI: [10.1177/2053951716631130](https://doi.org/10.1177/2053951716631130)
- KUBÁSEK, Mirek, [b. r.]. Brno jako ve hře z 90. let. In: *Brno 2000* [online] [cit. 2026-12-16]. Dostupné z: <https://brno2000.cz/>
- LAZER, David, Ryan KENNEDY, Gary KING a Alessandro VESPIGNANI, 2014. The Parable of Google Flu: Traps in Big Data Analysis. *Science*. Roč. 343, č. 6176, s. 1203–1205. ISSN 0036-8075. DOI: [10.1126/science.1248506](https://doi.org/10.1126/science.1248506)
- MCAFEE, Andrew a Erik BRYNJOLFSSON, 2012. Big data: the management revolution. *Harvard Business Review* [online]. Roč. 90, č. 10, s. 60–66, 68, 128 [cit. 2026-12-16]. ISSN 0017-8012. Dostupné z: <https://hbr.org/2012/10/big-data-the-management-revolution>
- DE MONTJOYE, Yves-Alexandre, César A. HIDALGO, Michel VERLEYSEN a Vincent D. BLONDEL, 2013. Unique in the Crowd: The privacy bounds of human mobility. *Scientific Reports*. Nature Publishing Group. Roč. 3, č. 1. ISSN 2045-2322. DOI: [10.1038/srep01376](https://doi.org/10.1038/srep01376)
- NIST BIG DATA PUBLIC WORKING GROUP DEFINITIONS AND TAXONOMIES SUBGROUP, 2015. *NIST Big Data Interoperability Framework: Volume 1, Definitions*. National Institute of Standards and Technology. DOI: [10.6028/NIST.SP.1500-1](https://doi.org/10.6028/NIST.SP.1500-1)
- OBERMEYER, Ziad, Brian POWERS, Christine VOGELI a Sendhil MULLAINATHAN, 2019. Dissecting racial bias in an algorithm used to manage the health of populations. *Science*. American Association for the Advancement of Science. Roč. 366, č. 6464, s. 447–453. ISSN 0036-8075. DOI: [10.1126/science.aax2342](https://doi.org/10.1126/science.aax2342)
- *Roční měření kvality ovzduší pomocí nové senzorové sítě přispěje ke vzniku digitálního dvojčete Brna*, 2026. In: *Brno Living Lab | MUNI RECETOX* [online]. 3. 8. 2026 [cit. 2026-12-16]. Dostupné z: <https://www.brnolivinglab.cz/ziva-laborator-jako-brno/novinky/1713074u-rocni-mereni-kvality-ovzdusi-pomoci-nove-senzorove-site-prispeje-ke-vzniku-digitalniho-dvojcete-brna>
- SPRÁVA INFORMAČNÍCH TECHNOLOGIÍ MĚSTA PLZNĚ, [b. r.]. Digitální dvojče – projekt DUET (HORIZON 2020). In: *SITMP* [online] [cit. 2026-12-16]. Dostupné z: <https://www.sitmp.cz/projekty_detail/digitalni-dvojce-projekt-duet/>
- ÚSTAV ZDRAVOTNICKÝCH INFORMACÍ A STATISTIKY ČR, [b. r.]. Datová podpora pro predikce potřeb sociálních a sociálně zdravotních služeb. In: *NZIP.cz* [online] [cit. 2026-12-16]. Dostupné z: <https://www.nzip.cz/szd>
- WU, C., R. BUYYA a K. RAMAMOHANARAO, 2016. Chapter 1 – Big Data Analytics = Machine Learning + Cloud Computing. In: BUYYA, Rajkumar, Rodrigo N. CALHEIROS a Amir Vahid DASTJERDI, ed. *Big Data: Principles and Paradigms*. Elsevier, s. 3–38. ISBN 978-0-12-809346-7. DOI: [10.1016/B978-0-12-805394-2.00001-5](https://doi.org/10.1016/B978-0-12-805394-2.00001-5)

</details>
