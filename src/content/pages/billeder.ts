/** /billeder · Billeder. Copy word for word from docs/copy.md § 3. */
import type { Page } from '../sections';
import { site } from '../site';
import { img, deco } from '../media';

export const page: Page = {
  title: 'Billeder',
  sections: [
    {
      type: 'S1', code: 'B1',
      slots: {
        theme: 'paper',
        eyebrow: 'Billeder',
        h1: 'Haver og billeder har hørt sammen i århundreder',
        lead: 'Fra malerier til landskabsfotografi har haven altid været et smukt motiv. Billeder gør haveglæden større for dig selv — og når de automatisk kobles til plante, bed og dato, bliver de lette at finde tilbage til.',
        cta: site.cta,
        // Round 2: one big composed graphic (real photos + paintings) instead of many small prints
        visual: { kind: 'collage', img: deco(img.b1Collage) },
      },
    },
    { type: 'S9', code: 'B1-break', slots: { theme: 'sand', statement: 'Slut med at scrolle igennem 4.812 billeder for at finde dahliabedet.' } },
    // Round 2: the four photo sections follow the V4 canvas: a full painting behind, prints on top.
    {
      type: 'S2', code: 'B1-billeder',
      slots: {
        eyebrow: 'Billeder',
        h2: 'Dine favoritbilleder finder hjem.',
        lead: 'Knyttet til planten, bedet og datoen.',
        visual: {
          kind: 'polaroids',
          layout: 'ropes',
          items: [
            { img: deco(img.fpBuketSofia), caption: 'Buket, aug' },
            { img: deco(img.fpHostJordbaer), caption: 'Høst · jordbær' },
            { img: deco(img.fpRanunkel), caption: 'Ranunkel' },
            { img: deco(img.fpDahliabedet), caption: 'Dahliabedet' },
            { img: deco(img.fpFloks), caption: 'Sommerfloks' },
            { img: deco(img.fpLavendelbedet), caption: 'Lavendelbedet' },
            { img: deco(img.fpQueenOfSweden), caption: 'Queen of Sweden' },
            { img: deco(img.fpCosmosbed), caption: 'Cosmosbedet' },
          ],
        },
        backdrop: { img: deco(img.bgFloks), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-buketter',
      slots: {
        eyebrow: 'Buketter',
        h2: 'Buketterne lever videre i årevis.',
        lead: 'Sæt plantelisten på billedet. Så ved du, hvad du skal så igen.',
        visual: {
          kind: 'bouquet',
          photo: { src: img.fpBuketBord, alt: 'Foto af en sommerbuket på bordet med dahliaer, zinnia og sommerblomster fra haven' },
          title: 'I buketten',
          items: [
            { img: deco(img.tZinnia), label: 'Zinnia' },
            { img: deco(img.cDahlia), label: 'Dahlia' },
            { img: deco(img.fSommerfloks), label: 'Sommerfloks' },
            { img: deco(img.tCosmos), label: 'Cosmos' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgPaeon), style: 'full', mirror: true },
      },
    },
    {
      type: 'S2', code: 'B1-host',
      slots: {
        eyebrow: 'Høst',
        h2: 'Høsten er sjov igen og igen.',
        lead: 'Når du plukker den — og når du finder billedet igen et halvt år senere.',
        visual: {
          kind: 'polaroids',
          layout: 'scatter',
          items: [
            { img: deco(img.fpHostGulerod), caption: 'Juli · gulerødder' },
            { img: deco(img.fpHostTomat), caption: 'Aug · tomathøst' },
            { img: deco(img.fpHostAgurk), caption: 'Juli · agurkhøst' },
          ],
          note: '… og lige så sjovt at finde igen i januar.',
        },
        backdrop: { img: deco(img.bgGraeskar), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-aar',
      slots: {
        eyebrow: 'År for år',
        h2: 'Samme sted. År 1, 3 og 5.',
        lead: 'Se bedet vokse til — side om side.',
        visual: {
          kind: 'years',
          labels: ['År 1', 'År 3', 'År 5'],
          imgs: [
            { src: img.fpAar1, alt: 'Haven i år 1' },
            { src: img.fpAar3, alt: 'Haven i år 3' },
            { src: img.fpAar5, alt: 'Haven i år 5' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgRoser), style: 'full', mirror: true },
      },
    },
    {
      type: 'S4', code: 'B1-share',
      slots: {
        h2: 'Billeder er sjove at dele med venner og familie.',
        // Round 2: tilted portrait prints with names on desktop (canvas); circles stay on mobile
        visual: {
          kind: 'people',
          style: 'tilted',
          items: [
            { img: deco(img.avLush), name: 'Mats' },
            { img: deco(img.avFreckledCarrot), name: 'Ella' },
            { img: deco(img.avElderly), name: 'Grete' },
            { img: deco(img.avHarvestSelfie), name: 'Bjørn' },
          ],
        },
        points: [
          { lead: 'Se dine bede modnes over årene', text: 'Sammenlign seks måneder med fire år side om side, og følg udviklingen i dine bede over tid.' },
          { lead: 'Reddet ud af kamerarullen', text: 'Tryk på en plante eller et bed og se hele dets billedhistorie. Slut med at scrolle gennem ti tusind telefonbilleder.' },
          { lead: 'Gem buketter med deres præcise planteliste', text: 'Tag sorterne i din yndlingsbuket fra snitblomstbedet, så du kan genskabe den næste sommer.' },
          { lead: 'Vis din have til dit havehold', text: 'Del et billede med dit hold for at identificere en ukendt plante, opdage en sygdom tidligt eller spørge, hvad du skal gøre — med hele din have som baggrund.' },
        ],
        columns: 4,
        link: { label: 'Se hvordan deling virker →', href: '/deling' },
        background: 'mint',
      },
    },
  ],
};
