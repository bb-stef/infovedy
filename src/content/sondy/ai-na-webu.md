---
title: Jak se AI objevuje na webu
poradi: 2
perex: Data o 2,5 milionu návštěv webových stránek ukazují, jak často se lidé s umělou inteligencí na webu skutečně setkávají.
autori: [Olha Pereplotchykova]
stav: hotovo
---

## Co se zkoumá nebo řeší

Studie analyzuje, jakým způsobem se dospělí v USA setkávají s umělou inteligencí při prohlížení webu.

## Jak (data a metoda)

Výzkum pracoval s daty o procházení internetu 900 amerických respondentů během března 2025. Zahrnul asi 2,5 milionu návštěv webových stránek, což odpovídalo asi 1,1 milionu unikátních URL. Obsah se podařilo analyzovat u zhruba milionu unikátních URL.

Data se zaznamenávala pouze ve webových prohlížečích na vlastních zařízeních respondentů. Do analýzy nebyla zahrnuta aktivita v mobilních aplikacích, na pracovních zařízeních ani na dynamicky personalizovaných stránkách, jako je TikTok.

V přípravné fázi dva lidé ručně prošli 509 webových stránek a každou označili buď jako stránku, kde se o AI píše podstatně, nebo jen okrajově. Výzkumníci pak natrénovali model logistické regrese, který se rozhodoval podle pěti konkrétních vodítek. Patřil mezi ně celkový počet slov souvisejících s AI na stránce včetně jiných označení AI (např. pokročilý algoritmus nebo strojové učení), počet zmínek o AI v titulku a v popisku stránky a také podíl slov spojených s AI na všech slovech stránky.

Model poté dostal k ohodnocení 400 dalších stránek, aby se zjistilo, do jaké míry je dokáže třídit samostatně.

## Co z toho plyne

Výsledky ukázaly, že zmínky o AI jsou všudypřítomné: 93 % respondentů navštívilo alespoň jednu stránku s termínem souvisejícím s AI (ve skutečnosti ale jen 49 % respondentů otevřelo stránku, kde byla AI hlavním tématem). Stránky zaměřené primárně na AI tvořily méně než 0,05 % všech zaznamenaných návštěv. Zajímavé je, že webové stránky AI nástrojů přímo navštívilo jen 13 % respondentů (u mladších dospělých 20 %).

Hlavním zdrojem obsahu generovaného AI zůstává vyhledávač Google: 58 % respondentů se setkalo se shrnutím vygenerovaným AI (AI Overview). Nejčastěji se objevovaly obecné výrazy jako *AI-powered/assisted/enhanced*, *AI images* apod.

Model fungoval docela dobře. Ze 100 stránek, které byly věnovány AI, jich správně našel 97. Občas ale docházelo k falešným poplachům: 28 % stránek, které model označil, zmiňovalo AI jen okrajově. Celkově model dosáhl F1 skóre 0,829, což se považuje za docela dobrý výsledek (maximum je 1).

## Přínos

Výzkumníci místo obvyklého dotazníkového šetření použili přístup založený na analýze big data – sledování 2,5 milionu návštěv webových stránek. K analýze natrénovali klasifikační model, který dokázal automaticky vyhodnotit, zda se o AI na stránce píše podstatně, nebo jen okrajově. Ukázaly se také typické limity webových big data, například personalizované uzavřené platformy typu TikTok nebo 28 % falešně pozitivních klasifikací modelu.

<details class="zdroje-blok">
<summary>Zdroje</summary>

- CHAPEKIS, A., A. LIEB, S. SHAH a A. SMITH, 2025. *What Web Browsing Data Tells Us About How AI Appears Online* [online]. Pew Research Center, 23. 5. 2025. Dostupné z: <https://www.pewresearch.org/data-labs/2025/05/23/what-web-browsing-data-tells-us-about-how-ai-appears-online/>

</details>
