---
title: Průmyslová činnost na moři ze satelitu
poradi: 4
perex: Satelitní snímky a strojové učení ukazují, kolik lodí na moři chybí ve veřejném systému sledování.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Cílem studie bylo vytvořit první podrobnou globální mapu průmyslových aktivit na moři v letech 2017–2021 (pohybu rybářských, dopravních i energetických lodí a rozmístění pevných mořských staveb). Výzkum řešil nedostatky veřejného sledování lodí systémem AIS (*Automatic Identification System*), který některé lodě buď vůbec nepoužívají, záměrně ho vypínají, nebo nejsou v dosahu satelitního pokrytí. Studie tak zkoumala rozsah těchto veřejně nesledovaných plavidel, mapovala mořské stavby a zachycovala jejich vývoj v čase, zejména dopad pandemie covidu-19.

## Jak (data a metoda)

Autoři zkombinovali 2 petabajty satelitních snímků programu Copernicus – 753 tisíc celoročních radarových snímků Sentinel-1 SAR (rozlišení přibližně 20 m) a skoro 2,5 milionu optických snímků Sentinel-2 (rozlišení 10 m) – s 53 miliardami GPS záznamů ze systému AIS a s globálními environmentálními rastry (rozlišení 1 km). Analýza pokryla přes 15 % oceánů, především pobřežní vody, kde probíhá více než 75 % průmyslové aktivity.

Zpracování probíhalo v cloudové infrastruktuře Google (Earth Engine, Compute Engine, BigQuery). K prvotní detekci autoři použili algoritmus CFAR, a aby odlišili pevné stavby od lodí, vytvořili měsíční řadu šestiměsíčních mediánových kompozitů, ve kterých pohyblivé objekty zmizely. Následně natrénovali tři hluboké konvoluční neuronové sítě založené na architekturách ResNet a ConvNeXt, které klasifikovaly přes 67 milionů obrazových výřezů. První síť ověřovala přítomnost lodí a odhadovala jejich délku, druhá rozlišovala ropné plošiny a větrné turbíny a třetí rozlišovala rybářská a nerybářská plavidla podle odhadnuté délky lodi a environmentálních dat. Párováním zjištěných lodí se záznamy AIS pak autoři určili, která plavidla jsou veřejně sledovaná a která v systému chybějí.

## Co z toho plyne

V kterémkoli okamžiku se v mapovaných vodách pohybovalo v průměru kolem 63 tisíc plavidel, z nichž zhruba polovinu tvořily rybářské lodě. Ukázalo se, že asi 75 % průmyslových rybářských lodí a asi 25 % dopravních a energetických lodí ve veřejném systému AIS zcela chybí. Aktivita na moři je prostorově docela soustředěná, protože polovina provozu připadá na méně než 3 % mapovaných buněk (o velikosti 0,1°) a naprostá většina probíhá v mělkých vodách (do hloubky 200 m).

Zahrnutí nesledovaných lodí výrazně změnilo dosavadní obraz založený jen na systému AIS: satelitní mapování prokázalo dominanci Asie (70 % světového rybolovu) a odhalilo nezmapovaný rybolov kolem jižní a jihovýchodní Asie a severní a západní Afriky. Ukázalo se také, že rybolov v severní a jižní části Středozemního moře je ve skutečnosti vyrovnaný. Metoda zachytila i ohniska možného nelegálního rybolovu kolem Severní Koreje nebo v chráněných oblastech.

Pandemie covidu-19 se v jednotlivých odvětvích projevila různě. Na jejím začátku v roce 2020 klesl rybolov o 12 ± 1 % a do roku 2021 se na úroveň před pandemií nevrátil, námořní doprava a energetický provoz ale zůstaly stabilní. Na konci roku 2021 bylo na moři přibližně 28 tisíc pevných staveb a počet větrných turbín se od roku 2017 víc než zdvojnásobil, takže převýšil počet ropných plošin. Zároveň se ukázalo, že ropné stavby vyvolávají pětkrát víc doprovodného lodního provozu než větrné, a rybářské trawlery se kvůli riziku zachycení sítí vyhýbají zóně do jednoho kilometru kolem ropných staveb.

## Přínos

Studie ukazuje, jak velký přínos má ve výzkumu big data spojení nezávislých pasivních senzorů s daty AIS a strojovým učením. Odhalila také, že i obrovské datasety z jednoho zdroje můžou vést ke zkresleným výsledkům, pokud nemají nezávislou kontrolu. Volně dostupný datový soubor a metodika studie můžou sloužit jako spolehlivý nástroj pro globální sledování oceánů, odhalování nelegálního rybolovu, ochranu mořských ekosystémů a zpřesňování odhadů emisí skleníkových plynů z námořní dopravy a energetiky.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- PAOLO, F. S., D. KROODSMA, J. RAYNOR, T. HOCHBERG, P. DAVIS, J. CLEARY, L. MARSAGLIA, S. OROFINO, C. THOMAS a P. HALPIN, 2024. Satellite mapping reveals extensive industrial activity at sea. *Nature*. Roč. 625, č. 7993, s. 85–91. DOI: [10.1038/s41586-023-06825-8](https://doi.org/10.1038/s41586-023-06825-8)

</details>
