/** /sv/mentor · Ditt trädgårdsteam (Swedish). */
import type { Page, S6Chat } from '../../sections';
import { getSite } from '../../i18n';
import { img, deco } from '../../media';

const siteSv = getSite('sv');

const mentorsSv = {
  mentorn: { name: 'Mentorn', img: img.avatarMentoren },
  arkitekten: { name: 'Arkitekten', img: img.avatarArkitekten },
  grottmanniskan: { name: 'Grottmänniskan', img: img.avatarHulemanden },
  botanikern: { name: 'Botanikern', img: img.avatarBotanikeren },
};

type M = keyof typeof mentorsSv;
const chat = (who: M, eyebrow: string | undefined, h2: string, question: string, answer: string, extra: Partial<S6Chat> = {}): S6Chat => ({
  ...(eyebrow ? { eyebrow } : {}),
  h2,
  questionLabel: 'Du frågar',
  question,
  answerLabel: `${mentorsSv[who].name} svarar`,
  answer,
  mentor: deco(mentorsSv[who].img),
  ...extra,
});

export const page: Page = {
  title: 'Ditt trädgårdsteam',
  sections: [
    {
      type: 'S1', code: 'M1',
      slots: {
        theme: 'forest',
        eyebrow: 'Din trädgård + AI',
        h1: 'Möt ditt nya trädgårdsteam',
        visual: {
          kind: 'family',
          img: { src: img.haveholdetFamilie, alt: 'Familjeporträtt av ditt trädgårdsteam: Mentorn, Arkitekten, Grottmänniskan och Botanikern' },
          members: [
            { label: 'Mentorn', detail: '“Frost på tisdag, min vän. Fikonträdet ska in.”' },
            { label: 'Arkitekten', detail: '“Bar jord från november till maj är slöseri med en bra rabatt.”' },
            { label: 'Grottmänniskan', detail: '“Vattna. Nu. Inte i morgon.”' },
            { label: 'Botanikern', detail: '“Veckans tre uppgifter, i den ordning trädgården behöver dem.”', active: true },
          ],
        },
      },
    },
    {
      type: 'S9', code: 'M2b',
      slots: {
        theme: 'paper',
        eyebrow: 'AI i dag',
        statement: 'Din AI-chatt är redan fantastisk. Men den kräver att du är bra på att ställa frågor.',
      },
    },
    {
      type: 'S2', code: 'M3',
      slots: {
        eyebrow: 'Problemet',
        h2: 'Den känner inte din trädgård.',
        visual: {
          kind: 'points',
          items: [
            { lead: 'Det är utmattande att upprepa kontext', text: 'Din exakta sort, jordtyp, eftermiddagsskugga och förra årets mjöldagg är redan tungt för en växt. Multiplicera med en hel trädgård och ingen orkar.' },
            { lead: 'Du kan inte ställa de bästa frågorna', text: '“Vad ska jag göra i helgen?” eller “Har jag glömt något?” är svårt för en AI som inte vet vad du odlar eller redan har gjort.' },
            { lead: 'Bra svar försvinner i ändlösa chattar', text: 'En chatt glömmer din trädgård mellan samtalen och guldkornen drunknar i långa trådar. Så du ställer samma svåra frågor om och om igen.' },
          ],
        },
        background: 'sand',
      },
    },
    {
      type: 'S9', code: 'M5',
      slots: {
        theme: 'forest',
        eyebrow: 'Vad ditt trädgårdsteam kan hjälpa dig med',
        statement: 'Från “vad ska jag göra i helgen?” till “rita om min rabatt”.',
      },
    },
    {
      type: 'S6', code: 'M5a',
      slots: chat('mentorn', 'Fråga helt enkelt', 'Enkla frågor. Överraskande vassa svar.',
        '"Vad ska jag göra i trädgården i helgen?"',
        'Tre saker sticker ut i helgen: dina ‘Café au Lait’-dahlior i söderrabatten ska toppas om du vill ha buskigare plantor, jordgubbarna behöver halm under bären innan regnet på tisdag, och ärtorna på spaljén har precis kommit igång — ge dem ett snöre. Resten klarar sig fint till nästa vecka.'),
    },
    {
      type: 'S6', code: 'M5b',
      slots: {
        eyebrow: 'En fredagsbriefing, kopplad till vädret',
        h2: 'Låt ditt team höra av sig till dig.',
        questionLabel: 'Du frågar',
        question: '"Ge mig en enkel uppdatering varje fredag om vad som behöver göras i trädgården, tack."',
        answerLabel: 'Grottmänniskan svarar',
        answer: 'Sol lördag. Blåst söndag. Bind upp riddarsporrar nu. Plocka squash innan de blir för stora. Vattna inte lerrabatt — regn måndag.',
        mentor: deco(mentorsSv.grottmanniskan.img),
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M5c',
      slots: chat('arkitekten', 'Bollplank för design och nya växter', 'Få förslag som faktiskt passar din trädgård — och din stil.',
        '"Min trädgård känns lite tom på våren — vad saknar jag?"',
        'Din trädgård toppar i juli, men på våren händer det inte så mycket — särskilt i framsidans rabatt. Upprepning är det som binder ihop en trädgård — du har redan nävan ‘Rozanne’ och lila salvia som trivs vid altanen. Upprepar du dem längs entrérabatten och lägger till tidiga botaniska tulpaner emellan, vaknar rabatten sex veckor tidigare. Ska jag göra en planteringsplan för hösten och lägga den i din kalender?'),
    },
    {
      type: 'S6', code: 'M5d',
      slots: chat('botanikern', 'Påminnelser innan de bra sorterna tar slut', 'Fånga de smala beställningsfönstren utifrån din egen önskelista.',
        '"Är det något jag borde beställa snart?"',
        'Dina tulpaner blommar just nu — och det är faktiskt bästa tiden att planera nästa vår. Du ser med egna ögon vad du gillar: ‘Queen of Night’ vid altanen är jättefin, medan ‘Apricot Beauty’ försvinner i entrérabatten. Lökarna bör planeras nu och beställas i början av sommaren innan de bästa sorterna tar slut. Ska jag skapa en önskelista utifrån det du gillar och påminna dig i början av juni?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5e',
      slots: chat('mentorn', 'Spara bra svar', 'Spara bra svar direkt på växten — så väntar de på dig nästa säsong.',
        '"Hur övervintrar jag mina dahlior?"',
        'Dina ‘Café au Lait’ och ‘Wizard of Oz’ ska upp när blasten har svartnat efter första frosten. Låt knölarna torka ett par dagar och lägg dem i lådor med torr torv i din ouppvärmda källare — kolla dem för röta i januari. Ska jag spara guiden direkt på dina dahlior och påminna dig när första nattfrosten närmar sig?',
        { lead: 'Varje svar och anteckning bygger vidare på ditt trädgårdsteams minne — med säsongsöversikter och “Förra året gjorde du …”-tips till nästa år.' }),
    },
    {
      type: 'S6', code: 'M5f',
      slots: chat('mentorn', 'Odlingsplaner för köksträdgården', 'Säg vad du vill odla — så löser ditt team pusslet.',
        '"Jag vill gärna odla kål och sallat i år — hur ska jag lägga upp det?"',
        'Du hade grönkål i Odlingslåda 2 förra året, så i år flyttar vi kålen till Låda 1 för växtföljdens skull. Sallaten sätter vi i den lätta halvskuggan i Låda 3 så att dina höga rosenbönor inte skuggar ut den, och ett par tagetes längs kanten hjälper mot skadedjur. Här är en färdig layout för dina tre odlingslådor — ska jag spara den i dina rabatter?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5g',
      slots: chat('arkitekten', '3D-skisser av dina rabatter', 'Se färgerna och strukturen över säsongen innan du gräver.',
        '"Vad tycker du om min nya perennrabatt?"',
        'Fin höjd längst bak, men det finns ett glapp i blomningen i juni och den gula rudbeckian står för nära den orange solhatten. Flytta rudbeckian ett steg västerut och sätt tre kantnepetor framför. Ska jag göra en 3D-skiss så du ser färgerna och strukturen i maj, juli och oktober innan spaden når jorden?'),
    },
    {
      type: 'S6', code: 'M5h',
      slots: chat('botanikern', 'Kom igång med din trädgård på 10 minuter', 'Ge din AI bilder, kvitton och anteckningar så bygger den din växtlista.',
        '"Här är bilder på mina rabatter och några kvitton från plantskolan — kan du hjälpa mig få ordning på min trädgård?"',
        'Jag hittade 23 växter på bilderna och 11 sorter på kvittona, och har lagt in dem i din växtlista. Nu kan du öppna Trädgård och se hela din trädgård — med växtkort, kalender och att-göra-lista klara för varje växt.',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5i',
      slots: chat('mentorn', 'Vad är det här för växt?', 'Ta en bild — och få namn, sort och diagnos.',
        '"Vad är det här för växt — och varför får bladen bruna fläckar?"',
        'Det är en dahlia — av blomman att döma ‘Café au Lait’, som du redan har två av i odlingslådan. De bruna fläckarna ser ut som bladfläcksjuka som trivs i fuktigt väder. Ta bort angripna blad, vattna vid roten i stället för över bladen och ge plantan mer luft. Ska jag lägga till den i din växtlista och påminna dig att kolla igen om två veckor?',
        { questionPhoto: { src: img.fCafe, alt: 'Foto av en Café au Lait-dahlia i trädgården' } }),
    },
    {
      type: 'S2', code: 'M4',
      slots: {
        eyebrow: 'Trädgårdsteamet',
        h2: 'Inga krångliga frågor. Bara tydliga svar skrivna för dig',
        items: [
          { text: 'Hela teamet känner dina växter, dina rabatter och ditt klimat' },
          { text: 'Proaktiv hjälp, små avstämningar och påminnelser i tid' },
          { text: 'Växla mellan Botanikern, Mentorn, Grottmänniskan och Arkitekten efter behov' },
          { text: 'Spara bra svar, rabattlayouter och inspiration direkt i din trädgård' },
        ],
        visual: {
          kind: 'device',
          device: 'tablet',
          bleed: true,
          img: { src: img.haveholdetChat, alt: 'Trädgårdsteamet i Trädgård på en surfplatta med Botanikern, Mentorn, Grottmänniskan och Arkitekten samt samtal och mappar' },
        },
        motion: 'rise',
      },
    },
    {
      type: 'S2', code: 'M7',
      slots: {
        eyebrow: 'Personliga anteckningar',
        h2: 'Trädgård skapar ett enkelt samarbete mellan dig och ditt trädgårdsteam',
        items: [
          { text: 'Fånga detaljerade anteckningar på sekunder. Vad blommade tidigt, vad slokade i värmen, vad flyttade du — kopplat till rätt växt, rabatt och datum.' },
          { text: 'Ge ditt team verkliga fakta. Varje observation går rakt in i teamets kontext och gör breda råd till vägledning byggd på din jord, ditt väder och dina sorter.' },
          { text: 'Upptäck det du inte visste att du skulle fråga om. Ditt trädgårdsteam ser mönster, dolda orsaker och smartare drag.' },
          { text: 'Allt prydligt samlat i din kalender. Dina faktiska så-, blomnings- och skördedatum sida vid sida med säsongsplanen.' },
        ],
        visual: {
          kind: 'monthnames',
          img: { src: img.noter, alt: 'Anteckningar i Trädgård sorterade efter månad och växt' },
          names: ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'],
        },
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M7b',
      slots: chat('arkitekten', undefined, 'Ditt team kan rita layouter och ge rådgivning',
        '"Gör en vårlayout för rundrabatten med det jag redan har."',
        'Tulpanerna i mitten, nävor längs kanten och plats för två nya perenner. Layouten ligger nu på rabattkortet.',
        {
          lead: 'Rita en rabatt på sekunder — form, mått och sol. Be ditt team om en layout utifrån dina växter och få förslaget inlagt växt för växt, redo att justera.',
          phone: { src: img.bede, alt: 'Rundrabatten i Trädgård med bilder, mått och en vårlayout växt för växt' },
        }),
    },
    {
      type: 'S9', code: 'M8',
      slots: {
        theme: 'forest',
        eyebrow: 'Din trädgårds historik',
        statement: 'Bästa tiden att börja var för fem år sedan. Näst bästa är i dag.',
        line: 'Om du älskar eller hatar gult, vad som faktiskt trivs i just ditt norrhörn och vilka sorter som var värda att odla. Det finns tusen saker om din trädgård som bara du vet. Den kunskapen finns bara kvar om du sparar den — och Trädgård gör det roligt.',
      },
    },
    {
      type: 'S10', code: 'M10',
      slots: {
        h2: 'Gratis i grunden. För alltid.',
        line: 'Vill du använda Trädgård som delat minne med ditt trädgårdsteam och spara dina anteckningar och din historik hos Trädgård, blir du medlem i The Society of Great Gardens.',
        cta: siteSv.cta,
        fine: 'Dina data är dina. Exportera gratis — alltid.',
        fan: [deco(img.pLavendel), deco(img.jul), deco(img.pSolsikke), deco(img.apr), deco(img.pTomat)],
      },
    },
  ],
};
