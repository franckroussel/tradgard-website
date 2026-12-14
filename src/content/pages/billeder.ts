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
        lead: 'Fra malerier til landskabsfotografi har haven altid været et smukt motiv. Billeder gør haveglæden større for dig selv — og når de automatisk kobles til plante, bed og dato, bliver de både lette et finde tilbage til samt et stærkt redskab for din havementor.',
        cta: site.cta,
        visual: {
          kind: 'collage',
          imgs: [img.c13, img.pTomat, img.c06, img.c21, img.pLavendel, img.c27, img.fCognac, img.pSolsikke, img.fLou, img.pAert, img.fWizard, img.pAgurk].map(deco),
        },
      },
    },
    { type: 'S9', code: 'B1-break', slots: { theme: 'sand', statement: 'Slut med at scrolle igennem 4.812 billeder for at finde dahliabedet.' } },
    {
      type: 'S2', code: 'B1-billeder',
      slots: {
        h2: 'Billeder',
        lead: 'Dine favoritbilleder finder hjem. Knyttet til planten, bedet og datoen.',
        visual: { kind: 'polaroids', items: [img.fCopperboy, img.fCafe, img.fLou, img.fCognac, img.fSommerfloks, img.fWizard].map((src) => ({ img: deco(src) })) },
      },
    },
    {
      type: 'S2', code: 'B1-buketter',
      slots: {
        h2: 'Buketter',
        lead: 'Buketterne lever videre i årevis. Sæt plantelisten på billedet. Så ved du, hvad du skal så igen.',
        visual: { kind: 'photo', img: { src: img.buket, alt: 'Foto af en sommerbuket med dahliaer, zinnia og jomfru i det grønne' } },
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S2', code: 'B1-host',
      slots: {
        h2: 'Høst',
        lead: 'Høsten er sjov igen og igen. Når du plukker den — og når du finder billedet igen et halvt år senere. … og lige så sjovt at finde igen i januar.',
        visual: { kind: 'polaroids', items: [img.tomater, img.jordbaer, img.graeskar].map((src) => ({ img: deco(src) })) },
      },
    },
    {
      type: 'S2', code: 'B1-aar',
      slots: {
        h2: 'År for år',
        lead: 'Samme sted. År 1, 3 og 5. Se bedet vokse til — side om side.',
        visual: { kind: 'years', labels: ['År 1', 'År 3', 'År 5'] },
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S4', code: 'B1-share',
      slots: {
        h2: 'Billeder er sjove at dele med venner og familie.',
        visual: { kind: 'people', items: [img.avLush, img.avFreckledCarrot, img.avElderly, img.avHarvestSelfie].map((src) => ({ img: deco(src) })) },
        points: [
          { lead: 'Se dine bede modnes over årene', text: 'Sammenlign seks måneder med fire år side om side, og følg udviklingen i dine bede over tid.' },
          { lead: 'Reddet ud af kamerarullen', text: 'Tryk på en plante eller et bed og se hele dets billedhistorie. Slut med at scrolle gennem ti tusind telefonbilleder.' },
          { lead: 'Gem buketter med deres præcise planteliste', text: 'Tag sorterne i din yndlingsbuket fra snitblomstbedet, så du kan genskabe den næste sommer.' },
          { lead: 'Vis din have til din mentor', text: 'Del et billede med din mentor for at identificere en ukendt plante, opdage en sygdom tidligt eller spørge, hvad du skal gøre — med hele din have som baggrund.' },
        ],
        link: { label: 'Se hvordan deling virker →', href: '/deling' },
        background: 'mint',
      },
    },
  ],
};
