/**
 * /mentor · Få en mentor. Copy word for word from docs/copy.md § 2, in the
 * page-map order (M4 comes after M6).
 */
import type { Page, S6Chat } from '../sections';
import { site } from '../site';
import { img, deco, mentors, mentorTags } from '../media';

type M = keyof typeof mentors;
const chat = (who: M, eyebrow: string, h2: string, question: string, answer: string, extra: Partial<S6Chat> = {}): S6Chat => ({
  eyebrow, h2,
  questionLabel: 'Du spørger', question,
  answerLabel: `${mentors[who].name} svarer`, answer,
  mentor: deco(mentors[who].img),
  ...extra,
});

export const page: Page = {
  title: 'Få en mentor',
  sections: [
    {
      type: 'S1', code: 'M1',
      slots: {
        theme: 'forest',
        eyebrow: 'Din have + AI',
        h1: 'Forbind din AI. Og få en mentor, der kender din have bedre end du gør.',
        lead: 'AI ved næsten alt om haver — bare ikke om din. Ved at koble din foretrukne AI sammen med Trädgård forvandler du en almindelig chat til en havementor, der kender dine planter, dine bede og dit klima.',
        cta: site.cta,
        secondary: { label: 'Se hvordan det virker →', href: '#m6' },
        visual: {
          kind: 'typing',
          label: 'Du spørger bare …',
          lines: [
            'Hvad skal jeg lave i haven i weekenden?',
            'Er der noget, jeg skal nå før frosten på torsdag?',
            'Skal jeg vande noget i aften?',
            'Har jeg glemt noget i denne måned?',
            'Er der noget, jeg bør bestille snart?',
          ],
        },
      },
    },
    {
      type: 'S5', code: 'M1b',
      slots: {
        variant: 'index', background: 'forest', mobileList: true,
        // Selling-point recaps instead of mentor names (Franck, review round 1). Draft copy: Franck will sharpen.
        // Order: Grete, Bjørn, Holger, Vera, Ida — each matches the use case that mentor answers below.
        tags: mentorTags(['Gode svar gemt på planten', 'Fredagsbriefing med vejret', 'Spørg helt enkelt', 'Skitser af dine bede', 'Bestil før det er udsolgt']),
      },
    },
    {
      type: 'S2', code: 'M2',
      slots: {
        eyebrow: 'AI i dag',
        h2: 'Din standard AI chat er allerede fantastisk.',
        lead: [
          'AI er i dag en dygtig sparringspartner, som alle har adgang til. Den har læst alle havebøger, set samtlige Youtube videoer og kan alle encyklopædier udenad.',
          'Bruger du ikke AI endnu, så prøv det i dag.',
        ],
        visual: {
          kind: 'bubbles',
          items: [
            '"Hvilken plante er det her?"',
            '"Hvad spiser mine grønkålsblade — og hvordan stopper jeg det uden sprøjtemidler?"',
            '"Hvilke stauder trives i tør skygge og blomstrer sent på sommeren?"',
            '"Kan jeg forspire agurker indendørs i denne uge?"',
            '"Giv mig tre farvepaletter til en snitblomsterkant."',
          ],
        },
      },
    },
    {
      type: 'S9', code: 'M2b',
      slots: {
        theme: 'paper',
        // Franck, review round 2: new statement, no subheader
        statement: 'Men den kræver du er god til at stille spørgsmål.',
      },
    },
    {
      type: 'S2', code: 'M3',
      slots: {
        eyebrow: 'Problemet',
        h2: 'Og den kender ikke din have.',
        lead: 'Hvor kloge dagens modeller end er, har de aldrig sat en fod i din have — og det giver tre meget konkrete problemer, som enhver haveejer løber ind i:',
        items: [
          { lead: 'Det er udmattende at gentage kontekst', text: 'Din præcise sort, jordtype, middagsskygge og sidste års skimmel er allerede tungt for én plante. Gang det op over en hel have, og ingen gider.' },
          { lead: 'Du kan ikke stille de bedste spørgsmål', text: '"Hvad skal jeg lave i weekenden?" eller "Har jeg glemt noget?" er svære for en AI, der ikke ved, hvad du dyrker eller allerede har gjort.' },
          { lead: 'Gode svar drukner i uendelige chatforløb', text: 'En chat glemmer din have mellem to samtaler, og guldkornene forsvinder i lange tråde. Så du stiller de samme svære spørgsmål igen og igen.' },
        ],
        check: false,
        visual: {
          kind: 'lines',
          label: 'Du forklarer … igen',
          lines: [
            'Jeg har lerjord, middagsskygge fra kl. 13, og sidste år fik tomaterne skimmel …',
            'Min ‘White Beauty’ står i det uopvarmede drivhus mod syd. Som jeg skrev i går …',
            'Hvad var det nu, du sagde om dahliaerne i foråret?',
            'Jeg har 48 planter. Skal jeg liste dem alle sammen igen?',
          ],
        },
        // Franck, round 2: explanation left, example chats right (desktop); mobile unchanged
        background: 'sand',
      },
    },
    {
      type: 'S9', code: 'M5',
      slots: {
        theme: 'forest',
        circles: true,
        eyebrow: 'Hvad din havementor kan hjælpe dig med',
        statement: 'Få gode svar. Også på de spørgsmål du ikke kan stille.',
        line: 'Når din AI kender din have, giver selv de korteste spørgsmål mere tilbage, end du havde regnet med.',
      },
    },
    {
      type: 'S6', code: 'M5a',
      slots: chat('holger', 'Stil de helt enkle spørgsmål', 'Du behøver ikke forklare hele din have først.',
        '"Hvad skal jeg lave i haven i weekenden?"',
        'Tre ting: Dine dahliaer i bed 2 skal op før frosten torsdag. Rosen ‘Desdemona’ har ikke fået regn i ni dage og trænger til en god vanding. Og tulipanløgene til forbedet ligger stadig i skuret — lørdag er perfekt til at få dem i jorden.'),
    },
    {
      type: 'S6', code: 'M5b',
      slots: {
        eyebrow: 'Få en opdatering hver fredag før weekenden',
        h2: 'Vejrudsigt og opgaver samlet, før du overhovedet spørger.',
        lead: 'Hver weekend starter med ro og overblik i stedet for at gå rundt i haven og spekulere på, hvor du skal begynde.',
        questionLabel: 'Du spørger',
        question: '"Giv mig en opdatering hver fredag, på hvad jeg skal gøre i weekenden. Tak."',
        answerLabel: 'Bjørn svarer · fredag kl. 8',
        answer: 'Lun sol lørdag, kraftig blæst søndag. Bind de høje riddersporer i bagbedet op før søndag eftermiddag, høst de første squash før de bliver for store, og vent med at vande lerbedet — der kommer regn mandag.',
        mentor: deco(mentors.bjorn.img),
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M5c',
      slots: chat('vera', 'Sparring og planlægning af dine bede', 'Få rådgivning fra en specialist i netop din have og præferencer',
        '"Min have er lidt kedelig. Hvad gør jeg?"',
        'Din have topper i juli, men i foråret sker der ikke meget — især i forbedet. Gentagelse er det, der binder en have sammen — du har allerede storkenæb ‘Rozanne’ og lilla salvie, der trives ved terrassen. Gentager du dem langs forbedet og lægger tidlige botaniske tulipaner ind imellem, vågner bedet seks uger tidligere. Skal jeg lave en planteplan til efteråret og lægge den i din kalender?'),
    },
    {
      type: 'S6', code: 'M5d',
      slots: chat('ida', 'Påmindelser før de gode sorter bliver udsolgt', 'Fang de smalle bestillingsvinduer ud fra din egen ønskeliste.',
        '"Er der noget, jeg bør bestille snart?"',
        'Dine tulipaner blomstrer lige nu — og det er faktisk det bedste tidspunkt at planlægge næste forår. Du kan se med egne øjne, hvad du kan lide: ‘Queen of Night’ ved terrassen står flot, mens ‘Apricot Beauty’ drukner i forbedet. Løgene skal planlægges nu og bestilles først på sommeren, før de gode sorter bliver udsolgt. Skal jeg lave en ønskeliste ud fra det, du kan lide, og minde dig om at bestille i starten af juni?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5e',
      // Franck, round 2: the big headline must stand alone (draft wording)
      slots: chat('grete', 'Gem gode svar', 'Gem gode svar direkte på planten — så de venter på dig næste sæson.',
        '"Hvordan overvintrer jeg mine dahliaer?"',
        'Dine ‘Café au Lait’ og ‘Wizard of Oz’ skal op, når toppen er sortnet af den første frost. Lad knoldene tørre et par dage, og læg dem i kasser med tør spagnum i din uopvarmede kælder — tjek dem for råd i januar. Skal jeg gemme guiden direkte på dine dahliaer og minde dig om det, når første nattefrost nærmer sig?',
        { lead: 'Hvert svar og hver note bygger videre på din mentors hukommelse — med sæsonopsamlinger og “Sidste år gjorde du …”-tips til næste år.' }),
    },
    {
      type: 'S6', code: 'M5f',
      slots: chat('holger', 'Bedplaner til køkkenhaven', 'Sig, hvad du har lyst til at dyrke — så klarer din mentor puslespillet.',
        '"Jeg vil gerne have kål og salat i år — hvordan skal jeg gøre?"',
        'Du havde grønkål i Bed 2 sidste år, så i år flytter vi kålen til Bed 1 for at passe på jorden og sædskiftet. Salaten sætter vi i den lette halvskygge i Bed 3, så dine høje pralbønner ikke skygger den væk, og et par tagetes i kanten hjælper mod skadedyr. Her er et færdigt layout til dine tre højbede — skal jeg gemme det i dine bede?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5g',
      slots: chat('vera', '3D-skitser af dine bede & egne haveportrætter', 'Se farverne og strukturen hen over sæsonen, før du graver.',
        '"Hvad synes du om mit nye staudebed?"',
        'Flot højde bagerst, men der er et hul i blomstringen i juni, og den gule rudbeckia står tæt op ad den orange solhat. Flyt rudbeckiaen et skridt mod vest, og sæt tre kattemynter foran. Skal jeg lave en 3D-rendering, så du kan se farverne og strukturen hen over maj, juli og oktober, før spaden rammer jorden?',
        { lead: 'Lav også illustrerede portrætter af dig og din husstand, der gør din have og dine delte cirkler umiskendeligt jeres.' }),
    },
    {
      type: 'S6', code: 'M5h',
      slots: chat('ida', 'Få oprettet din have på 10 minutter', 'Giv din AI billeder, kvitteringer og noter, så bygger den din planteliste.',
        '"Her er billeder af mine bede og et par kvitteringer fra planteskolen — kan du hjælpe mig med at få styr på min have?"',
        'Jeg fandt 23 planter på billederne og 11 sorter på kvitteringerne, og dem har jeg lagt ind i din planteliste. Nu kan du åbne Trädgård og se hele din have — med plantekort, kalender og gøremål klar til hver eneste plante.',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5i',
      slots: chat('holger', 'Hvad er det for en plante?', 'Tag et billede — og få navn, sort og diagnose.',
        '"Hvad er det her for en plante — og hvorfor får bladene brune pletter?"',
        'Det er en dahlia — efter blomsten at dømme ‘Café au Lait’, som du allerede har to af i højbedet. De brune pletter ligner bladplet, som trives i fugtigt vejr. Fjern de angrebne blade, vand ved roden i stedet for over bladene, og giv planten mere luft. Skal jeg lægge den i din planteliste og minde dig om at tjekke den igen om to uger?',
        { questionPhoto: { src: img.fCafe, alt: 'Foto af en Café au Lait-dahlia i haven' } }),
    },
    {
      type: 'S7', code: 'M6',
      slots: {
        eyebrow: 'Kom i gang',
        h2: 'Forbind din AI på to minutter',
        cards: [
          { number: '1', h3: 'Opret en Trädgård-konto', text: 'Også selvom den er helt tom — din havementor kan fylde din planteliste op for dig.' },
          { number: '2', h3: 'Forbind Trädgård i Claude eller ChatGPT', text: 'Åbn din AI, tilføj Trädgård, og godkend adgangen med ét klik.' },
          { number: '3', h3: 'Bare begynd at tale', text: 'Spørg "Hvad skal jeg lave i haven i weekenden?", eller smid billeder, kvitteringer og skitser ind for at bygge din planteliste på få minutter.' },
        ],
        cta: site.cta,
        background: 'mint',
      },
    },
    {
      type: 'S2', code: 'M4',
      slots: {
        eyebrow: 'Når den kender din have, ændrer samtalen sig',
        h2: 'Ingen lange forklaringer først. Bare spørg.',
        lead: [
          'Trädgård klarer selv de grundlæggende sæsonopgaver — klimabaserede sæsonplaner, lokale frostdatoer og korte guides på dit eget sprog. Det giver dig frihed til at bruge din havementor, når du vil i dybden.',
          'Fordi din forbundne AI allerede kan se dine planter, sorter, bede, dit klima og din historik, kan du stille helt simple spørgsmål — og få overraskende skarpe svar tilbage. Og du kan gemme de bedste svar, der hvor du let finder dem om seks måneder.',
        ],
        visual: {
          kind: 'flow',
          source: { src: img.listePlanteliste, alt: 'Din planteliste i Trädgård' },
          mentor: deco(mentors.holger.img),
          title: 'Holger',
          line: 'Forbind til din AI: Claude, ChatGPT eller en anden AI.',
        },
      },
    },
    {
      type: 'S2', code: 'M7',
      slots: {
        eyebrow: 'Personlige noter',
        h2: 'Trädgård skaber et let samarbejde mellem dig og din mentor',
        lead: 'Din mentor ved meget om havearbejde — og den er skræmmende god til at gætte med fuld overbevisning, når den mangler fakta. Dine simple noter, samlet over tid, giver dig selv hukommelse om en uge, et halvt år og fem år — og styrer din mentor ind på din haves virkelighed i stedet for selvsikre gæt.',
        items: [
          { text: 'Fang detaljerede noter på få sekunder. Hvad blomstrede tidligt, hvad hang med hovedet i varmen, hvad flyttede du — koblet til den rigtige plante, det rigtige bed og datoen.' },
          { text: 'Giv din mentor virkelige fakta. Hver observation går direkte ind i din mentors kontekst og gør brede råd til vejledning bygget på din jord, dit vejr og dine sorter.' },
          { text: 'Opdag det, du ikke vidste, du skulle spørge om. Din mentor kobler trådene og spotter mønstre, skjulte årsager og smartere træk.' },
          { text: 'Alt samlet pænt i din kalender. Dine faktiske så-, blomstrings- og høstdatoer side om side med sæsonplanen.' },
        ],
        visual: {
          kind: 'monthnames',
          img: { src: img.noter, alt: 'Noter i Trädgård: 160 noter, sorteret efter måned og plante' },
          names: ['Januar', 'Februar', 'Marts', 'April', 'Maj', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'December'],
        },
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M7b',
      slots: chat('vera', 'Bede og layouts · sammen med din mentor', 'Du tegner bedet. Din mentor laver layoutet.',
        '"Lav et forårslayout til rundbedet med det, jeg allerede har."',
        'Tulipanerne i midten, storkenæb langs kanten og plads til to nye stauder. Layoutet ligger nu på bedkortet.',
        {
          lead: 'Tegn et bed på få sekunder — form, mål og sol. Bed din mentor om et layout ud fra dine planter, og få forslaget lagt ind plante for plante, klar til at justere.',
          phone: { src: img.bede, alt: 'Rundbedet i Trädgård med billeder, mål og et forårslayout plante for plante' },
          backdrop: deco(img.bgDrivhusM7b),
        }),
    },
    {
      type: 'S9', code: 'M8',
      slots: {
        theme: 'forest',
        eyebrow: 'Din haves historik',
        statement: 'Det bedste tidspunkt at starte var for fem år siden. Det næstbedste er i dag.',
        line: 'Om du elsker eller hader gult, hvad der rent faktisk trives i netop dit nordhjørne, og hvilke sorter der var værd at dyrke. Der findes tusind ting om din have, som kun du ved. Den viden findes kun, hvis du gemmer den — og Trädgård gør det sjovt.',
      },
    },
    {
      type: 'S7', code: 'M9',
      slots: {
        eyebrow: 'Åben MCP, privatliv & dataejerskab',
        h2: 'En nem og sjov app til dig — og rene, strukturerede data for din AI.',
        cards: [
          { h3: 'Åben MCP-standard', text: 'Ingen leverandørbinding. Trädgård forbinder via MCP (Model Context Protocol), den åbne standard bag Claude, ChatGPT og moderne AI-agenter. Brug den AI, du kan lide i dag, og skift frit om fem år.' },
          { h3: 'Struktureret kontekst fra første sekund', text: 'Din agent får ren adgang til planter, sorter, vurderinger, bede, jord og lys, klimazone, sæsonplaner — og dine noter og historik, når du gemmer dem.' },
          { h3: 'Tydelige rettigheder & privatliv', text: 'Du godkender selv hver agent via standard OAuth og fjerner adgangen med ét klik. Trädgård sælger aldrig dine havedata.' },
          { h3: 'Vælg den AI, du kan lide', text: 'Du vælger frit den AI-leverandør, du foretrækker — og du kan altid skifte. Alle dine data og al din historik bliver på din Trädgård-konto, ikke hos AI-leverandøren.' },
          { h3: 'Dine data forbliver dine for altid', text: 'Eksportér og download alt når som helst — helt gratis.' },
          { text: 'Kan en AI tage fejl? Ja. Modellerne er forskellige, og rådene kommer fra den AI, du selv vælger — ikke fra Trädgård. Vi peger gerne på agenter, der fungerer godt, men valget er dit. Og dør dine dahliaer, er det altså ikke vores skyld.', dark: true },
        ],
      },
    },
    {
      type: 'S10', code: 'M10',
      slots: {
        h2: 'Gratis i kernen. For altid.',
        line: 'Vil du bruge Trädgård som delt hukommelse med din AI og gemme dine noter og din historik hos Trädgård, bliver du medlem af The Society of Great Gardens.',
        cta: site.cta,
        fine: 'Dine data er dine. Eksportér gratis — altid.',
        fan: [deco(img.pLavendel), deco(img.jul), deco(img.pSolsikke), deco(img.apr), deco(img.pTomat)],
      },
    },
  ],
};
