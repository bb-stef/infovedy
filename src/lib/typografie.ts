/**
 * Česká typografie: nezlomitelné mezery (U+00A0), aby řádek nekončil
 * jednopísmennou předložkou nebo spojkou a aby se netrhaly dvojice jako
 * „95 %“, „s. 36“ nebo „DOI: 10.…“.
 *
 * Používá se automaticky pro všechny HTML stránky (src/middleware.ts)
 * a pro texty v generovaných souborech ke stažení. Do zdrojových textů
 * se nezlomitelné mezery nepíšou ručně.
 */

const NBSP = '\u00a0';

/** Znaky, po kterých může začínat slovo (mezera, závorka, uvozovka, pomlčka…). */
const PRED_SLOVEM = String.raw`\s\u00a0(\[„“"'‚‘/–—>-`;

/** k, s, v, z, o, u, a, i (malá i velká) jako samostatné slovo, za ním mezera. */
const JEDNOPISMENNE = new RegExp(
  String.raw`(?<=^|[${PRED_SLOVEM}])([ksvzouaiKSVZOUAI])[ \t\r\n]+(?=\S|$)`,
  'g',
);

/** Číslo a znak procenta nebo promile. */
const PROCENTA = /(\d)[ \t\r\n]+(%|‰)/g;

/** Zkratky před číslem v citacích: s. 36, č. 1, roč. 24. */
const ZKRATKY_PRED_CISLEM = /(?<=^|[\s\u00a0(,;])((?:s|č|roč|Roč|kap|obr|tab)\.)[ \t\r\n]+(?=\d)/g;

/** Rozsah čísel s pomlčkou (s. 137–144, 2014–2016) se nezalomí za pomlčkou. */
const ROZSAH = /(\d)–(?=\d)/g;
const SPOJENI_SLOV = '\u2060';

/** Údaj „[b. r.]“ (bez roku) se nerozděluje. */
const BEZ_ROKU = /\[b\.[ \t\r\n]+r\.\]/g;

/** Označení DOI, ISBN a ISSN se drží s číslem. */
const OZNACENI_IDENTIFIKATORU = /\b(DOI|ISBN|ISSN):?[ \t\r\n]+(?=\S|$)/g;

function upravText(text: string): string {
  return text
    .replace(JEDNOPISMENNE, `$1${NBSP}`)
    .replace(PROCENTA, `$1${NBSP}$2`)
    .replace(ZKRATKY_PRED_CISLEM, `$1${NBSP}`)
    .replace(BEZ_ROKU, `[b.${NBSP}r.]`)
    .replace(ROZSAH, `$1${SPOJENI_SLOV}–${SPOJENI_SLOV}`)
    .replace(OZNACENI_IDENTIFIKATORU, (m, oznaceni: string) => `${oznaceni}${m.includes(':') ? ':' : ''}${NBSP}`);
}

/** Pro čistý text (např. obsah generovaného dokumentu Word). */
export function nezlomitelneMezery(text: string): string {
  return upravText(text);
}

/** Obsah těchto prvků zůstává beze změny. */
const NEMENIT = /(<(script|style|pre|code|textarea)\b[\s\S]*?<\/\2\s*>|<!--[\s\S]*?-->)/gi;
const ZNACKA = /(<[^>]*>)/g;

/**
 * Pro HTML: mění jen text mezi značkami, nikdy atributy, skripty, styly ani kód.
 * Mezera na konci textového úseku se nahradí, jen když za ní začíná vložený
 * prvek (např. odkaz), takže „v <a>odkazu</a>“ se také nerozdělí.
 */
export function nezlomitelneMezeryVHtml(html: string): string {
  return html
    .split(NEMENIT)
    .map((kus, i) => {
      // split se 2 skupinami vrací [text, chráněný blok, název prvku, text, …]
      if (i % 3 === 1) return kus;
      if (i % 3 === 2) return '';
      return kus
        .split(ZNACKA)
        .map((usek) => (usek.startsWith('<') ? usek : upravText(usek)))
        .join('');
    })
    .join('');
}
