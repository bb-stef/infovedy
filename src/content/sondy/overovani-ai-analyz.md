---
title: Jak analytici ověřují analýzy vytvořené AI
poradi: 4
perex: Generativní AI dnes píše i datové analýzy. Studie sledovala 22 analytiků při kontrole výsledků, ve kterých byly schválně chyby.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Studie zkoumá, jak datoví analytici ověřují správnost a spolehlivost datových analýz vytvořených umělou inteligencí.

## Jak (data a metoda)

Autoři vyvinuli prototyp webové aplikace, který se skládá ze tří hlavních částí. Levý panel zobrazuje motivaci úlohy, podrobný analytický cíl a popis datasetu. Hlavní panel simuluje konverzaci mezi uživatelem a AI asistentem. AI v něm popisuje postup, vygenerovaný kód s komentáři, výsledky spuštění kódu a také data, která vznikla po jednotlivých operacích. Aby kód a popisy mezivýsledků nepřekážely plynulému čtení, jsou skryté za tlačítky *show/hide*. Pravý panel zobrazuje datové tabulky a vizualizaci celé analýzy, kterou vygenerovala AI.

Aby omezili rušivé vlivy, použili autoři místo složitých vizuálních systémů známé a přístupné artefakty (standardní tabulky, takže účastníci nemuseli ovládat nové programy). Účastníci navíc nemohli AI posílat doplňující prompty – autoři tak mohli sledovat, jak člověk hotovému výstupu rozumí a jak ho analyzuje.

Úlohy a datasety vycházely z benchmarku ARCADE (Yin a kol. 2022), tedy ze skutečných datasetů nahraných na platformu Kaggle a z analytických dotazů, které napsali skuteční výzkumníci.

Autoři provedli kvalitativní studii s 22 profesionálními analytiky, kteří řešili celkem 10 úloh založených na reálných datasetech. Většina úloh obsahovala chyby vygenerované AI – například v analýze letů AI chybně vyfiltrovala data a nesprávně spočítala počet letů. Dvě z deseti úloh chyby neobsahovaly, aby účastníci nevycházeli z předpokladu, že každá analýza je chybná.

## Co z toho plyne

Ve většině případů analytici začínali postupem (*procedure-oriented*): zjišťovali, co AI v daném kroku udělala, aby pochopili průběh analýzy. Jakmile si začali všímat nepřesností ve vygenerovaném obsahu, přeorientovali se na data (*data-oriented*) a ověřovali, jestli data dávají smysl. Datové artefakty (tabulky a vizualizace) přitom sloužily jako opora při ověřování postupu a procedurální artefakty (vysvětlení postupu, vygenerovaný kód v Pythonu a komentáře v kódu) pomáhaly pochopit dataset a zjistit, zda AI prompt pochopila správně.

Způsob ověřování souvisel s dosavadní praxí účastníků. Analytici zvyklí na velké datasety například začínali rovnou tabulkami, formulovali si hypotézy a prověřovali anomálie a chyby v datech. Softwaroví inženýři naopak k ověřování přistupovali hlavně jako k revizi kódu (*code review*).

## Přínos

Studie přináší několik doporučení pro datové analytiky i pro vývojáře AI nástrojů. Analytici by mohli rozvíjet svou datovou gramotnost, aktivně používat rychlé kontroly (*sanity checks*) a umět rozlišit, co vygenerovala AI a co deterministický nástroj. Vývojáři by mohli lépe propojovat kód s konkrétními daty v tabulkách, učit AI jasně označovat předpoklady o datech, přidávat do rozhraní automatické kontrolní mechanismy, jako jsou testovací scénáře, a nabízet převod kódu do srozumitelnější podoby.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- GU, Ken, Ruoxi SHANG, Tim ALTHOFF, Chenglong WANG a Steven M. DRUCKER, 2024. How Do Analysts Understand and Verify AI-Assisted Data Analyses? In: *Proceedings of the CHI Conference on Human Factors in Computing Systems (CHI '24)*. New York: ACM. DOI: [10.1145/3613904.3642497](https://doi.org/10.1145/3613904.3642497)

</details>
