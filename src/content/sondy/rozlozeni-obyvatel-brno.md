---
title: Kolik lidí je právě v centru Brna
poradi: 5
perex: Podle mobilních dat je v centru Brna během dne víc lidí, než ukazuje sčítání lidu.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Studie se zabývá časoprostorovým modelováním rozložení obyvatel pomocí lokalizačních dat z mobilních sítí, které lze využít v krizovém řízení, urbanismu a dopravě. Cílem bylo zpřesnit prostorový odhad přítomnosti osob (*estimated human presence*, EHP), protože dosavadní data vedla k výraznému nadhodnocení nebo podhodnocení skutečného počtu lidí v zasažené oblasti.

## Jak (data a metoda)

Výzkumníci se soustředili na čtyři základní územní jednotky v centru Brna (náměstí Svobody, Janáčkovo divadlo, Zelný trh a Přízova), kde se koncentruje mnoho lidí a které slouží jako velké dopravní uzly.

Data poskytl mobilní operátor O2 přes rozhraní SDAPI (socio-demografické API; *application programming interface* – rozhraní pro programování aplikací). Pocházela z 12 po sobě jdoucích pondělí od listopadu 2017 do ledna 2018, vždy za 24 hodin (od 21:00 v neděli do 21:00 v pondělí) ve dvouhodinových intervalech. Data se dělila na dvě skupiny: lidi, kteří se na stejném místě zdrželi déle než 30 minut (pobyt uvnitř budov), a lidi, kteří tam byli kratší dobu (pohyb na ulici).

Výzkumníci data doplnili o půdorysy budov, které zkombinovali s údaji ČSÚ o počtu podlaží, a vypočítali tak celkovou podlahovou plochu. Budovy také roztřídili na rezidenční, administrativní a komerční. Použili rovněž dataset GEOSTAT, převedený z původního rastru 1 × 1 km na buňky o velikosti 100 × 100 m.

Budovám pak přiřadili v čase proměnlivé váhy pravděpodobnosti výskytu lidí a podle vážené podlahové plochy vypočítali počet návštěvníků v jednotlivých budovách. Budovy následně prostorově přiřadili k buňkám mřížky a pohybující se osoby k nezastavěným částem buněk.

## Co z toho plyne

Výzkum potvrdil, že sčítání lidu skutečný počet lidí v centru Brna výrazně podhodnocovalo. U rezidenčních budov ukázala mobilní data vyšší počet lidí u 87 % budov v noci a u 70 % budov ve dne. Data ze sčítání poměrně přesně odpovídala jen u malých budov do 100 obyvatel.

Ukázalo se také, že během dne nastává několik špiček, dopoledne i odpoledne – například v 7:00 nebo mezi 13:00 a 15:00.

## Přínos

Navržená metoda umožňuje určit skutečná místa koncentrace lidí a jejich proměny v čase ve významných částech města. Studie ukázala, že mobilní data lze využít při plánování postupů pro případ krizové situace.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- KUBÍČEK, Petr, Milan KONEČNÝ, Zdeněk STACHOŇ, Jie SHEN, Lukáš HERMAN, Tomáš ŘEZNÍK, Karel STANĚK, Radim ŠTAMPACH a Šimon LEITGEB, 2019. Population Distribution Modelling at Fine Spatio-temporal Scale Based on Mobile Phone Data. *International Journal of Digital Earth*. Roč. 12, č. 11, s. 1319–1340. ISSN 1753-8947. DOI: [10.1080/17538947.2018.1548654](https://doi.org/10.1080/17538947.2018.1548654)

</details>
