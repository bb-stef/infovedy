---
title: Dojížďka a funkční zóny Brna
poradi: 1
perex: Jak se z pasivních dat mobilní sítě dá poznat, které části Brna jsou obytné, které centrální a které přechodové.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Cílem studie z roku 2023 bylo využít pasivní lokalizační data z mobilní sítě k vytvoření časových „signatur“ jednotlivých částí města a na jejich základě provést územní členění (*urban zonation*) Brna.

Studie pracovala jen s hodinovými profily odchozí mobility obyvatel a posloužila jako prvotní výzkum a základ pro navazující studii z roku 2024. V ní autoři model rozšířili a zaměřili se na obousměrné toky (nejen odchozí, ale i příchozí). K datasetu navíc přidali informace o příměstské dojížďce z celého Jihomoravského kraje.

## Jak (data a metoda)

V obou studiích autoři využili pasivní záznamy mobilní sítě. Telefony se síti hlásí minimálně jednou za půl hodiny, a proto tato data pokrývají pohyb lidí rovnoměrněji než aktivní hovory nebo data ze sociálních sítí.

Studie z roku 2023 použila data z jednoho týdne v říjnu 2019, během kterého se shromáždila data o pohybu obyvatel mezi 48 brněnskými katastrálními územími (13 tisíc obyvatel Brna). Dataset navazující studie obsahoval tyto informace a navíc údaje o dojížďce do Brna z celého Jihomoravského kraje (32 tisíc obyvatel Brna a Jihomoravského kraje, celkem přibližně 3 miliony záznamů).

V původní studii autoři pro každé území vytvořili vektor o 168 složkách (7 dní × 24 hodin), kde každá hodnota udávala podíl odchozích cest z daného území v danou hodinu. Data následně zredukovali pomocí analýzy hlavních komponent (*principal component analysis*, PCA) a dál pracovali se dvěma hlavními komponentami, které vysvětlovaly asi 73 % celkového rozptylu. Metodou lokte (*elbow method*) pak jako optimální počet stanovili tři klastry.

V navazující studii autoři spočítali pro každé ze 48 území čtyři hodinové vektory, každý o 168 složkách (hodinách v týdnu). Spojením příchozích a odchozích, vnitroměstských i příměstských toků vznikl vektor o 672 složkách. Ten pomocí PCA zredukovali na 7 komponent, které vysvětlovaly asi 81 % celkového rozptylu. Stejně jako v původní studii zvolili tři klastry.

## Co z toho plyne

Původní studie pomohla vymezit tři hlavní funkční zóny města. V rezidenčním klastru se objevil výrazný ranní odchozí tok (souvisí s odjezdem do škol a do práce). V centrálním klastru se tato špička posouvala na odpoledne (lidé opouštějí pracoviště a centrum). Přechodový klastr kombinoval ranní i odpolední toky – jde o zóny mezi centrem a obytnými částmi. Mezi klastry se navíc ukázal velký rozdíl (až 200–300 %) v podílu obecních budov a v podílu obyvatel žijících v rodinných domech. Na severozápadním a jižním okraji Brna se objevila prostorová nepravidelnost, která souvisela s koncentrací komerčních a průmyslových areálů.

Navazující studie dosavadní výsledky rozšířila. Centrální klastr se vyznačoval ranním přílivem a odpoledním odlivem lidí, v rezidenčním klastru převládaly ranní odchody a večerní návraty a hybridní klastr tvořil přechodové zóny, ve kterých se vyskytovaly oba typy dynamiky. Podíl obecních budov a obyvatel v rodinných domech se mezi klastry tentokrát lišil o více než 200 %.

Díky zahrnutí příměstských toků se centrální klastr oproti původnímu výzkumu zvětšil o 6 %, převážná většina území ale zůstala ve stejných klastrech. Zajímavým zjištěním bylo, že některé části města ležící v periferním klastru mohou vykazovat znaky centrálního klastru, což souvisí s přítomností velkého nákupního centra (například Mokrá Hora).

## Přínos

Původní i navazující studie ukázaly, že pasivní data mobilních operátorů jsou dostupným a přesným nástrojem pro sledování skutečné dynamiky města. Dají se využít k plánování dopravy podle potřeb jednotlivých částí města a jsou přínosná i pro strategické územní plánování.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- BOGOMOLOV, Y., A. BELYI, O. MIKEŠ a S. SOBOLEVSKY, 2023. Urban Zoning Using Intraday Mobile Phone-Based Commuter Patterns in the City of Brno. In: GERVASI, O. a kol., ed. *Computational Science and Its Applications – ICCSA 2023*. Cham: Springer. Lecture Notes in Computer Science, sv. 13957. DOI: [10.1007/978-3-031-36808-0_35](https://doi.org/10.1007/978-3-031-36808-0_35)
- BOGOMOLOV, Y., A. BELYI a S. SOBOLEVSKY, 2024. Urban delineation through a prism of intraday commute patterns. *Frontiers in Big Data*. Roč. 7, 1356116. DOI: [10.3389/fdata.2024.1356116](https://doi.org/10.3389/fdata.2024.1356116)

</details>
