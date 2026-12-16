import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';
import { AUTORI_TESTU, SITE, SOUBOR_TESTU, url } from '../../../lib/site';
import { nezlomitelneMezery as nbsp } from '../../../lib/typografie';

/**
 * Testové otázky s klíčem jako dokument Word pro vyučujícího.
 * Generuje se při buildu ze src/data/otazky.json, takže je vždy stejný jako test na webu.
 */
export const getStaticPaths = (() => [{ params: { soubor: SOUBOR_TESTU } }]) satisfies GetStaticPaths;

const PISMENA = ['a', 'b', 'c', 'd'];

export const GET: APIRoute = async ({ site }) => {
  const otazky = await getCollection('otazky');
  const autori = AUTORI_TESTU;
  const webTestu = new URL(url('material/test/'), site).href;

  const uvod = [
    new Paragraph({ text: `${SITE.nazev}: testové otázky s klíčem`, heading: HeadingLevel.TITLE }),
    new Paragraph({
      children: [
        new TextRun(`${SITE.predmet}, ${SITE.instituce}, ${SITE.semestr}. Autor otázek: ${autori.join(', ')}.`),
      ],
    }),
    new Paragraph({ children: [new TextRun(`Online verze testu: ${webTestu}`)] }),
    new Paragraph({
      children: [
        new TextRun(
          `${otazky.length} otázek, u každé čtyři možnosti a jedna správná odpověď. Správná možnost je vyznačená tučně, pod ní je klíč s vysvětlením. Souhrnný klíč je na konci dokumentu.`,
        ),
      ],
      spacing: { after: 240 },
    }),
  ];

  const telo = otazky.flatMap((q, i) => [
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      keepNext: true,
      children: [new TextRun(`${i + 1}. ${nbsp(q.data.otazka)}`)],
    }),
    ...q.data.moznosti.map(
      (m, j) =>
        new Paragraph({
          keepNext: true,
          indent: { left: 360 },
          children: [new TextRun({ text: `${PISMENA[j]}) ${nbsp(m)}`, bold: j === q.data.spravna })],
        }),
    ),
    new Paragraph({
      spacing: { before: 80, after: 240 },
      children: [
        new TextRun({ text: `Správná odpověď: ${PISMENA[q.data.spravna]})`, bold: true }),
        ...(q.data.vysvetleni ? [new TextRun({ text: ` ${nbsp(q.data.vysvetleni)}`, italics: true })] : []),
      ],
    }),
  ]);

  const souhrn = [
    new Paragraph({ text: 'Souhrnný klíč', heading: HeadingLevel.HEADING_2, pageBreakBefore: true }),
    new Paragraph({
      children: [
        new TextRun(otazky.map((q, i) => `${i + 1}${PISMENA[q.data.spravna]}`).join(', ')),
      ],
    }),
  ];

  const doc = new Document({
    title: `${SITE.nazev}: testové otázky s klíčem`,
    creator: autori.join(', '),
    styles: { default: { document: { run: { font: 'Calibri', size: 22, language: { value: 'cs-CZ' } } } } },
    sections: [{ children: [...uvod, ...telo, ...souhrn] }],
  });

  const data = await Packer.toBuffer(doc);
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    },
  });
};
