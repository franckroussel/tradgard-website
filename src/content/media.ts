/**
 * Every image the pages use, imported once. Alt text is set where an image is
 * placed (src/content/pages/*.ts); decorative images get alt="".
 */
import type { ImageMetadata } from 'astro';
import type { Img } from './sections';

// Crest (localized: Danish, Swedish & International/English)
import crestDa from '../assets/img/crest/crest-da.webp';
import crestSvImg from '../assets/img/crest/crest-sv.png';
import crestEnImg from '../assets/img/crest/crest-en.png';
// Screens
import heroPlanteliste from '../assets/img/screens/hero-planteliste.webp';
import listePlanteliste from '../assets/img/screens/liste-planteliste-hi.webp';
import phoneTomat from '../assets/img/screens/kal-phone-hero.webp';
import kalTomat from '../assets/img/screens/kal-kal-tomat.webp';
import kalTomatHost from '../assets/img/screens/kal-tomat-host.webp';
import kalDahlia from '../assets/img/screens/kal-drill-down-watering-dahlia.webp';
import todo from '../assets/img/screens/todo-hero-full.webp';
import noter from '../assets/img/screens/noter-hero2.webp';
import bede from '../assets/img/screens/bede-rundbedet.jpg';
import delFrugtparken from '../assets/img/screens/del-frugtparken.webp';
import delFrugtparkenV2 from '../assets/img/screens/del-frugtparken-v2.jpg';
import delFrugtparkenKreds from '../assets/img/screens/del-frugtparken-kreds.png';
import delDahliaFeed from '../assets/img/screens/del-dahlia-feed.png';
import delDahlia from '../assets/img/screens/del-dahlia-journal.webp';
import delPlanteliste from '../assets/img/screens/del-planteliste.png';
import delPlantelisteHires from '../assets/img/screens/del-planteliste-hires.png';
import delTomatVarieties from '../assets/img/screens/del-tomat-varieties.png';
import faktaTomat from '../assets/img/screens/fakta-tomat.webp';
import faktaGrid from '../assets/img/screens/fakta-grid.webp';
import faktaSolsikke from '../assets/img/screens/fakta-solsikke.png';
import pasningTomat from '../assets/img/screens/pasning-tomat.png';
import haveholdetChat from '../assets/img/screens/haveholdet-chat.png';
import guideTomat from '../assets/img/screens/guide-tomat-spiring.webp';
// Paintings
import panAgurk from '../assets/img/paintings/pan-agurk.webp';
import panRidderspore from '../assets/img/paintings/pan-ridderspore.webp';
import panHortensia from '../assets/img/paintings/pan-hortensia.webp';
import panKosmos from '../assets/img/paintings/pan-kosmos.webp';
import bgSolsikke from '../assets/img/paintings/bg-solsikke.webp';
import haveSolnedgang from '../assets/img/paintings/have-solnedgang.webp';
import haveBaenk from '../assets/img/paintings/have-baenk.png';
import tomatH4 from '../assets/img/paintings/h4-tomat.webp';
import bgDrivhus from '../assets/img/paintings/bg-drivhus.webp';
import cDahlia from '../assets/img/paintings/c-dahlia.jpg';
import cRose from '../assets/img/paintings/c-rose.jpg';
import cKrokus from '../assets/img/paintings/c-krokus.jpg';
import cLavendel from '../assets/img/paintings/c-lavendel.jpg';
import bgFloks from '../assets/img/paintings/bg-floks.webp';
import bgPaeon from '../assets/img/paintings/bg-paeon.webp';
import bgGraeskar from '../assets/img/paintings/bg-graeskar.webp';
import bgRoser from '../assets/img/paintings/bg-roser.webp';
import bgDrivhusM7b from '../assets/img/paintings/bg-drivhus-m7b.webp';
import heroVintergaek from '../assets/img/paintings/hero-vintergaek.png';
import heroJordbaer from '../assets/img/paintings/hero-jordbaer.png';
import heroTomat from '../assets/img/paintings/hero-tomat.png';
import heroSolsikke from '../assets/img/paintings/hero-solsikke.png';
// Mentors
import avatarMentoren from '../assets/img/mentors/avatar-mentoren.png';
import avatarArkitekten from '../assets/img/mentors/avatar-arkitekten.png';
import avatarHulemanden from '../assets/img/mentors/avatar-hulemanden.png';
import avatarBotanikeren from '../assets/img/mentors/avatar-botanikeren.png';
import haveholdetFamilie from '../assets/img/mentors/haveholdet-familie-ink.png';
// Months
import jan from '../assets/img/months/jan.webp';
import feb from '../assets/img/months/feb.webp';
import mar from '../assets/img/months/mar.webp';
import apr from '../assets/img/months/apr.webp';
import maj from '../assets/img/months/maj.webp';
import jun from '../assets/img/months/jun.webp';
import jul from '../assets/img/months/jul.webp';
import aug from '../assets/img/months/aug.webp';
import sep from '../assets/img/months/sep.webp';
import okt from '../assets/img/months/okt.webp';
import nov from '../assets/img/months/nov.webp';
import dec from '../assets/img/months/dec.webp';
// Personas
import avNy from '../assets/img/personas/av-ny.webp';
import avSeedling from '../assets/img/personas/av-seedling.webp';
import avFamilie from '../assets/img/personas/av-familie.webp';
import avFreckledCarrot from '../assets/img/personas/av-freckled-carrot.webp';
import avElderly from '../assets/img/personas/av-elderly.webp';
import avBasketGran from '../assets/img/personas/av-basket-gran.webp';
import avNord from '../assets/img/personas/av-nord.webp';
import avHarvestSelfie from '../assets/img/personas/av-harvest-selfie.webp';
import avLush from '../assets/img/personas/av-lush.webp';
import avFreckledWater from '../assets/img/personas/av-freckled-water.webp';
import avHerbs from '../assets/img/personas/av-herbs.webp';
import avBouquet from '../assets/img/personas/av-bouquet.webp';
import avMetteLavendel from '../assets/img/personas/av-mette-lavendel.jpg';
import avJonasArtiskok from '../assets/img/personas/av-jonas-artiskok.jpg';
import selNy from '../assets/img/personas/sel-ny.png';
import selFamilie1 from '../assets/img/personas/sel-familie-1.png';
import selFamilie2 from '../assets/img/personas/sel-familie-2.png';
import selFamilie3 from '../assets/img/personas/sel-familie-3.png';
import selErfaren1 from '../assets/img/personas/sel-erfaren-1.png';
import selErfaren2 from '../assets/img/personas/sel-erfaren-2.png';
import selNord1 from '../assets/img/personas/sel-nord-1.png';
import selNord2 from '../assets/img/personas/sel-nord-2.png';
import selBolig from '../assets/img/personas/sel-bolig.png';
import selAltan from '../assets/img/personas/sel-altan.png';
// Tag images (painted)
import tagPlanteliste from '../assets/img/tags/planteliste.jpg';
import tagKalender from '../assets/img/tags/kalender.jpg';
import tagHavementor from '../assets/img/tags/havementor.jpg';
import tagNoter from '../assets/img/tags/noter.jpg';
import tagBede from '../assets/img/tags/bede.jpg';
import tagBilleder from '../assets/img/tags/billeder.jpg';
import tagVenner from '../assets/img/tags/venner.jpg';
// Painted plants
import pAert from '../assets/img/plants/p-aert.webp';
import pAgurk from '../assets/img/plants/p-agurk.webp';
import pAubergine from '../assets/img/plants/p-aubergine.webp';
import pBasilikum from '../assets/img/plants/p-basilikum.webp';
import pBoegehaek from '../assets/img/plants/p-boegehaek.webp';
import pLavendel from '../assets/img/plants/p-lavendel.webp';
import pSolsikke from '../assets/img/plants/p-solsikke.webp';
import pTomat from '../assets/img/plants/p-tomat.webp';
import pVintergaek from '../assets/img/plants/p-vintergaek.webp';
import mTimian from '../assets/img/plants/m-timian.webp';
import mAert from '../assets/img/plants/m-aert.webp';
import mAeble from '../assets/img/plants/m-aeble.webp';
import pkTomat from '../assets/img/plants/pk-tomat.webp';
import pkAert from '../assets/img/plants/pk-aert.webp';
import pkSyren from '../assets/img/plants/pk-syren.webp';
import pkTulipan from '../assets/img/plants/pk-tulipan.webp';
import wSyren from '../assets/img/plants/w-syren.webp';
import wStorkenaeb from '../assets/img/plants/w-storkenaeb.webp';
import wYuzu from '../assets/img/plants/w-yuzu.webp';
import wVedbend from '../assets/img/plants/w-vedbend.webp';
import wTulipan from '../assets/img/plants/w-tulipan.webp';
import wAebletrae from '../assets/img/plants/w-aebletrae.webp';
import wSyriskRose from '../assets/img/plants/w-syrisk-rose.webp';
import wTimian from '../assets/img/plants/w-timian.webp';
import wTomat from '../assets/img/plants/w-tomat.webp';
import wAert from '../assets/img/plants/w-aert.webp';
import wViol from '../assets/img/plants/w-viol.webp';
import tomater from '../assets/img/plants/tomater.jpg';
import jordbaer from '../assets/img/plants/jordbaer.jpg';
import graeskar from '../assets/img/plants/graeskar.jpg';
import tZinnia from '../assets/img/plants/t-zinnia.jpg';
import tCosmos from '../assets/img/plants/t-cosmos.jpg';
// Photos
import buket from '../assets/img/photos/buket.webp';
import buketCut from '../assets/img/photos/buket-cut.webp';
import b1Collage from '../assets/img/photos/b1-collage.webp';
import c06 from '../assets/img/photos/c-06.webp';
import c13 from '../assets/img/photos/c-13.webp';
import c14 from '../assets/img/photos/c-14.webp';
import c21 from '../assets/img/photos/c-21.webp';
import c27 from '../assets/img/photos/c-27.webp';
import fCafe from '../assets/img/photos/f-cafe.webp';
import fCognac from '../assets/img/photos/f-cognac.webp';
import fCopperboy from '../assets/img/photos/f-copperboy.webp';
import fLou from '../assets/img/photos/f-lou.webp';
import fSommerfloks from '../assets/img/photos/f-sommerfloks.webp';
import fWizard from '../assets/img/photos/f-wizard.webp';
import fpBuketSofia from '../assets/img/photos/fp-buket-sofia.jpg';
import fpHostJordbaer from '../assets/img/photos/fp-host-jordbaer.jpg';
import fpRanunkel from '../assets/img/photos/fp-ranunkel.jpg';
import fpDahliabedet from '../assets/img/photos/fp-dahliabedet.jpg';
import fpFloks from '../assets/img/photos/fp-floks.jpg';
import fpLavendelbedet from '../assets/img/photos/fp-lavendelbedet.jpg';
import fpQueenOfSweden from '../assets/img/photos/fp-queen-of-sweden.jpg';
import fpCosmosbed from '../assets/img/photos/fp-cosmosbed.jpg';
import fpBuketBord from '../assets/img/photos/fp-buket-bord.jpg';
import fpHostGulerod from '../assets/img/photos/fp-host-gulerod.webp';
import fpHostTomat from '../assets/img/photos/fp-host-tomat.jpg';
import fpHostAgurk from '../assets/img/photos/fp-host-agurk.jpg';
import fpAar1 from '../assets/img/photos/fp-aar-1.jpg';
import fpAar3 from '../assets/img/photos/fp-aar-3.jpg';
import fpAar5 from '../assets/img/photos/fp-aar-5.jpg';

export const img = {
  crestDa, crestSvImg, crestEnImg,
  heroPlanteliste, listePlanteliste, phoneTomat, kalTomat, kalTomatHost, kalDahlia, todo, noter, bede, delFrugtparken, delFrugtparkenV2, delFrugtparkenKreds, delDahlia, delDahliaFeed, delPlanteliste, delPlantelisteHires, delTomatVarieties, faktaTomat, faktaGrid, faktaSolsikke, pasningTomat, haveholdetChat, guideTomat,
  panAgurk, panRidderspore, panHortensia, panKosmos, bgSolsikke, haveSolnedgang, haveBaenk, tomatH4, bgDrivhus, cDahlia, cRose, cKrokus, cLavendel,
  bgFloks, bgPaeon, bgGraeskar, bgRoser, bgDrivhusM7b, heroVintergaek, heroJordbaer, heroTomat, heroSolsikke,
  avatarMentoren, avatarArkitekten, avatarHulemanden, avatarBotanikeren, haveholdetFamilie,
  jan, feb, mar, apr, maj, jun, jul, aug, sep, okt, nov, dec,
  avNy, avSeedling, avFamilie, avFreckledCarrot, avElderly, avBasketGran, avNord, avHarvestSelfie, avLush, avFreckledWater, avHerbs, avBouquet, avMetteLavendel, avJonasArtiskok,
  selNy, selFamilie1, selFamilie2, selFamilie3, selErfaren1, selErfaren2, selNord1, selNord2, selBolig, selAltan,
  tagPlanteliste, tagKalender, tagHavementor, tagNoter, tagBede, tagBilleder, tagVenner,
  pAert, pAgurk, pAubergine, pBasilikum, pBoegehaek, pLavendel, pSolsikke, pTomat, pVintergaek, mTimian, mAert, mAeble,
  pkTomat, pkAert, pkSyren, pkTulipan, tomater, jordbaer, graeskar, tZinnia, tCosmos,
  wSyren, wStorkenaeb, wYuzu, wVedbend, wTulipan, wAebletrae, wSyriskRose, wTimian, wTomat, wAert, wViol,
  buket, buketCut, b1Collage, c06, c13, c14, c21, c27, fCafe, fCognac, fCopperboy, fLou, fSommerfloks, fWizard,
  fpBuketSofia, fpHostJordbaer, fpRanunkel, fpDahliabedet, fpFloks, fpLavendelbedet, fpQueenOfSweden, fpCosmosbed,
  fpBuketBord, fpHostGulerod, fpHostTomat, fpHostAgurk, fpAar1, fpAar3, fpAar5,
} satisfies Record<string, ImageMetadata>;

/** A decorative image: it adds nothing a screen reader user would miss. */
export const deco = (src: ImageMetadata): Img => ({ src, alt: '' });

/** The localized crests, as the spec allows: upright. */
export const crest: Img = { src: crestDa, alt: 'Trädgård Danmark-våbenskjoldet' };
export const crestSv: Img = { src: crestSvImg, alt: 'Trädgård Sverige-vapenskölden' };
export const crestEn: Img = { src: crestEnImg, alt: 'The Trädgård crest' };

export const mentors = {
  grete: { name: 'Mentoren', img: avatarMentoren },
  bjorn: { name: 'Hulemanden', img: avatarHulemanden },
  holger: { name: 'Mentoren', img: avatarMentoren },
  vera: { name: 'Arkitekten', img: avatarArkitekten },
  ida: { name: 'Botanikeren', img: avatarBotanikeren },
};

export const months = [
  ['Jan', jan], ['Feb', feb], ['Mar', mar], ['Apr', apr], ['Maj', maj], ['Jun', jun],
  ['Jul', jul], ['Aug', aug], ['Sep', sep], ['Okt', okt], ['Nov', nov], ['Dec', dec],
].map(([label, src]) => ({ label: label as string, img: deco(src as ImageMetadata) }));

/** The four mentor tags (H8): each open-eyes avatar with a label set per page. */
export const mentorTags = (labels: [string, string, string, string, string]) =>
  Object.values(mentors).map((m, i) => ({ label: labels[i], img: deco(m.img) }));

/** The core garden team (Mentoren, Arkitekten, Hulemanden, Botanikeren) with short role descriptions. */
export const coreTeamTags = [
  { label: 'Mentoren', img: deco(avatarMentoren), line: 'Din erfarne sparringspartner i hverdagen' },
  { label: 'Arkitekten', img: deco(avatarArkitekten), line: 'Tegner bedlayouts, former og sammensætninger' },
  { label: 'Hulemanden', img: deco(avatarHulemanden), line: 'Korte, kontante beskeder om hvad der skal gøres nu' },
  { label: 'Botanikeren', img: deco(avatarBotanikeren), line: 'Nørdet planteviden, sorter og sæsonens opgaver' },
];
