// Service pages (phase 1: static; phase 2 moves this to the `services` table).
// Copy rules: formal "u", only facts from CLAUDE.md or claims already on the site.
// Claims that still need the client's confirmation are listed in docs/IMPLEMENTATION_PLAN.md §1.8.

export type ServicePoint = { icon: string; title: string; text: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  nav: string;
  metaTitle: string;
  description: string;
  hero: { label: string; title: string; italic: string; lead: string; img: string; imgPos?: string };
  /** Photo for the service tiles, when it should differ from the hero. */
  tile?: string;
  intro: { title: string; italic: string; text: string };
  points: ServicePoint[];
  /** Product categories shown under "Uit onze webwinkel". Empty: no product block. */
  productCats: string[];
  shopLink?: string;
  faq: Faq[];
};

export const services: Service[] = [
  {
    slug: 'zonnepanelen',
    nav: 'Zonnepanelen',
    metaTitle: 'Zonnepanelen laten plaatsen in de Randstad | Solvanta Energy',
    description:
      'Zonnepanelen met dakscan, legplan en installatie door eigen monteurs in Amsterdam, Rotterdam, Utrecht en Den Haag. Vaste prijs, u betaalt pas na akkoord.',
    hero: {
      label: 'Zonnepanelen',
      title: 'Uw dak, ',
      italic: 'een kleine centrale.',
      lead: 'Full black panelen, ontworpen voor uw dak en uw verbruik. Van dakscan tot app, met één aanspreekpunt.',
      img: '/img/street.webp',
    },
    tile: '/img/ref-1.webp',
    intro: {
      title: 'Ontworpen voor ',
      italic: 'zelf verbruiken.',
      text: 'Vanaf 1 januari 2027 verdient u vooral aan stroom die u zelf gebruikt. Daarom ontwerpen wij het systeem rond uw verbruik, niet rond het grootste aantal panelen dat op het dak past.',
    },
    points: [
      { icon: 'i-sun', title: 'Legplan op maat', text: 'Op basis van luchtfoto’s en uw verbruik maken wij een legplan met verwachte opbrengst per maand.' },
      { icon: 'i-shield', title: 'Eigen monteurs', text: 'Vaste ploegen die elk daktype in de Randstad kennen. Wie de offerte bespreekt, weet wie er op uw dak staat.' },
      { icon: 'i-check', title: 'Vaste prijs', text: 'Na de dakscan krijgt u één prijs. Wijkt de situatie af, dan overleggen wij eerst.' },
      { icon: 'i-bolt', title: 'Inzicht via de app', text: 'Live inzicht in opwek en verbruik. Presteert een paneel minder, dan ziet u dat, en wij ook.' },
    ],
    productCats: ['panelen', 'pakketten'],
    shopLink: '/producten?categorie=panelen',
    faq: [
      { q: 'Hoeveel panelen heb ik nodig?', a: 'Een vuistregel: deel uw jaarverbruik door ongeveer 365 kWh. Bij 3.500 kWh komt u op circa 10 panelen van 430 Wp. Met de besparingscalculator ziet u direct een indicatie.' },
      { q: 'Lonen zonnepanelen nog na het einde van de salderingsregeling?', a: 'Ja. Vanaf 1 januari 2027 verdient u vooral door stroom zelf te gebruiken in plaats van terug te leveren. Met een slim ontwerp, eventueel een thuisbatterij en apparaten op zonuren blijft het voor de meeste woningen interessant. Wij rekenen het voor uw situatie door.' },
      { q: 'Hoe lang duurt de installatie?', a: 'Voor een gemiddelde woning met 10 tot 16 panelen zijn onze monteurs meestal binnen één werkdag klaar.' },
    ],
  },
  {
    slug: 'thuisbatterijen',
    nav: 'Thuisbatterijen',
    metaTitle: 'Thuisbatterij laten installeren | Solvanta Energy',
    description:
      'Bewaar uw zonnestroom voor de avond. Thuisbatterijen met advies, installatie en app, in Amsterdam, Rotterdam, Utrecht en Den Haag.',
    hero: {
      label: 'Thuisbatterijen',
      title: 'Zon overdag, ',
      italic: 'stroom ’s avonds.',
      lead: 'Een thuisbatterij bewaart wat uw panelen overdag opwekken, zodat u het ’s avonds zelf gebruikt in plaats van terug te leveren.',
      img: '/img/garage.webp',
    },
    intro: {
      title: 'Niet voor iedereen, ',
      italic: 'wel eerlijk doorgerekend.',
      text: 'Een batterij is vooral interessant als u overdag weinig thuis bent, een warmtepomp of elektrische auto heeft, of een dynamisch energiecontract gebruikt. Wij rekenen beide scenario’s voor u door, met en zonder batterij.',
    },
    points: [
      { icon: 'i-bolt', title: 'Meer eigen verbruik', text: 'Overdag laden, ’s avonds ontladen. Zo gebruikt u een groter deel van uw eigen opwek.' },
      { icon: 'i-plug', title: 'Past bij uw omvormer', text: 'Wij controleren of uw huidige omvormer en meterkast geschikt zijn, of adviseren een hybride omvormer.' },
      { icon: 'i-shield', title: 'Veilig geplaatst', text: 'Wij kiezen samen met u een geschikte plek, bijvoorbeeld in de garage of de bijkeuken.' },
      { icon: 'i-leaf', title: 'Klaar voor 2027', text: 'Ontworpen voor de situatie na het einde van de salderingsregeling.' },
    ],
    productCats: ['batterijen'],
    shopLink: '/producten?categorie=batterijen',
    faq: [
      { q: 'Heb ik een thuisbatterij nodig?', a: 'Niet altijd. Een batterij is vooral interessant als u overdag weinig thuis bent, een warmtepomp of elektrische auto heeft, of een dynamisch energiecontract gebruikt. Wij rekenen beide scenario’s voor u door.' },
      { q: 'Kan een batterij bij mijn bestaande zonnepanelen?', a: 'Vaak wel. Wij controleren eerst uw omvormer en meterkast. Soms is een hybride omvormer nodig; dat staat dan in de offerte.' },
      { q: 'Hoe lang duurt het plaatsen?', a: 'Een batterij kost doorgaans een halve dag extra bovenop de installatie van panelen, of een halve dag als losse klus.' },
    ],
  },
  {
    slug: 'omvormers',
    nav: 'Omvormers',
    metaTitle: 'Omvormer vervangen of plaatsen | Solvanta Energy',
    description:
      'Hybride en string-omvormers voor nieuwe en bestaande zonnepanelen, met installatie door eigen monteurs in de Randstad.',
    hero: {
      label: 'Omvormers',
      title: 'Het hart van ',
      italic: 'uw systeem.',
      lead: 'De omvormer zet de gelijkstroom van uw panelen om in stroom voor uw stopcontact. Een hybride omvormer stuurt ook een thuisbatterij aan.',
      img: '/img/ref-5.webp',
    },
    intro: {
      title: 'String of hybride: ',
      italic: 'wat past bij u?',
      text: 'Een string-omvormer is de eenvoudige keuze voor alleen panelen. Denkt u nu of later aan een thuisbatterij, dan is een hybride omvormer vaak voordeliger dan later twee apparaten.',
    },
    points: [
      { icon: 'i-bolt', title: 'Juiste capaciteit', text: 'Wij stemmen het vermogen af op het aantal panelen en de ligging van uw dak.' },
      { icon: 'i-plug', title: 'Batterij-klaar', text: 'Een hybride omvormer maakt het eenvoudig om later een thuisbatterij toe te voegen.' },
      { icon: 'i-shield', title: 'Vervanging', text: 'Is uw huidige omvormer defect of verouderd? Wij vervangen hem en controleren meteen de rest van het systeem.' },
      { icon: 'i-eye', title: 'Monitoring', text: 'Opwek en verbruik per dag, maand en jaar in de app.' },
    ],
    productCats: ['omvormers'],
    shopLink: '/producten?categorie=omvormers',
    faq: [
      { q: 'Wanneer kies ik een hybride omvormer?', a: 'Als u nu of later een thuisbatterij wilt. Een hybride omvormer stuurt panelen en batterij samen aan.' },
      { q: 'Kunnen jullie mijn bestaande omvormer vervangen?', a: 'Ja. Wij bekijken eerst uw huidige systeem en adviseren een omvormer die past bij uw panelen.' },
    ],
  },
  {
    slug: 'laadpalen',
    nav: 'Laadpalen',
    metaTitle: 'Laadpaal thuis laten installeren | Solvanta Energy',
    description:
      'Laad uw elektrische auto met eigen zonnestroom. Laadpalen met installatie door eigen monteurs in Amsterdam, Rotterdam, Utrecht en Den Haag.',
    hero: {
      label: 'Laadpalen',
      title: 'Rijden op ',
      italic: 'uw eigen zon.',
      lead: 'Een laadpaal die slim samenwerkt met uw zonnepanelen laadt uw auto zoveel mogelijk met stroom van uw eigen dak.',
      img: '/img/garage.webp',
      imgPos: 'center 60%',
    },
    tile: '/img/products/p8.webp',
    intro: {
      title: 'Laden wanneer ',
      italic: 'de zon schijnt.',
      text: 'Een elektrische auto is een grote verbruiker. Door te laden op zonuren gebruikt u meer van uw eigen opwek. Wij controleren vooraf of uw meterkast de extra belasting aankan.',
    },
    points: [
      { icon: 'i-sun', title: 'Laden op zonuren', text: 'De laadpaal kan rekening houden met wat uw panelen op dat moment opwekken.' },
      { icon: 'i-plug', title: 'Meterkastcheck', text: 'Wij controleren de aansluiting en de groepen vooraf, zodat er niets verrast.' },
      { icon: 'i-shield', title: 'Eigen monteurs', text: 'Plaatsing en aansluiting door onze eigen ploegen.' },
      { icon: 'i-clock', title: 'Snel geregeld', text: 'Een laadpaal kost doorgaans een halve dag, los of samen met panelen.' },
    ],
    productCats: ['laadpalen'],
    shopLink: '/producten?categorie=laadpalen',
    faq: [
      { q: 'Is mijn meterkast geschikt voor een laadpaal?', a: 'Dat controleren wij vooraf. Soms is een extra groep of een zwaardere aansluiting nodig; dat staat dan duidelijk in de offerte.' },
      { q: 'Kan ik een laadpaal combineren met zonnepanelen?', a: 'Ja. Juist die combinatie zorgt ervoor dat u meer van uw eigen zonnestroom gebruikt.' },
    ],
  },
  {
    slug: 'zakelijk',
    nav: 'Zakelijk',
    metaTitle: 'Zonnepanelen voor bedrijven | Solvanta Energy',
    description:
      'Zonnepanelen en opslag voor bedrijfspanden in de Randstad. Een voorstel op maat na een gratis dakscan.',
    hero: {
      label: 'Zakelijk',
      title: 'Uw bedrijfsdak ',
      italic: 'aan het werk.',
      lead: 'Ook voor bedrijfspanden maken wij een ontwerp op basis van uw dak en uw verbruiksprofiel, met één aanspreekpunt van dakscan tot oplevering.',
      img: '/img/ref-2.webp',
    },
    intro: {
      title: 'Een voorstel ',
      italic: 'op maat.',
      text: 'Elk bedrijfsdak en elk verbruiksprofiel is anders. Daarom werken wij zakelijk niet met vaste pakketten, maar met een voorstel na een dakscan en een gesprek over uw verbruik.',
    },
    points: [
      { icon: 'i-eye', title: 'Dakscan', text: 'Wij beoordelen het dak, de constructie en de aansluiting voordat wij een voorstel doen.' },
      { icon: 'i-bolt', title: 'Verbruiksprofiel', text: 'Wij kijken wanneer uw bedrijf stroom gebruikt, zodat zoveel mogelijk opwek direct wordt verbruikt.' },
      { icon: 'i-check', title: 'Heldere offerte', text: 'Eén offerte met materialen, installatie en eventuele extra kosten, zonder verrassingen.' },
      { icon: 'i-shield', title: 'Eigen monteurs', text: 'Uitvoering door onze eigen ploegen, met een vast aanspreekpunt.' },
    ],
    productCats: [],
    faq: [
      { q: 'Werken jullie ook voor bedrijven buiten de Randstad?', a: 'Ons werkgebied is Amsterdam, Rotterdam, Utrecht en Den Haag en omgeving. Twijfelt u, neem dan contact op.' },
      { q: 'Hoe vraag ik een zakelijk voorstel aan?', a: 'Vul het aanvraagformulier in en kies “Eerst advies”. Wij nemen contact op om een dakscan te plannen.' },
    ],
  },
  {
    slug: 'onderhoud',
    nav: 'Onderhoud',
    metaTitle: 'Onderhoud en controle van zonnepanelen | Solvanta Energy',
    description:
      'Controle, storingen en nazorg voor uw zonnepanelen, omvormer en thuisbatterij in de Randstad.',
    hero: {
      label: 'Onderhoud en nazorg',
      title: 'Jaren zon, ',
      italic: 'zonder zorgen.',
      lead: 'Zonnepanelen hebben weinig onderhoud nodig. Merkt u toch dat de opbrengst daalt, of geeft de omvormer een storing, dan kijken wij mee.',
      img: '/img/ref-3.webp',
    },
    intro: {
      title: 'Wij zien het ',
      italic: 'vaak eerder dan u.',
      text: 'Via de app ziet u live hoeveel uw panelen opwekken. Presteert een paneel minder, dan ziet u dat, en wij ook. Zo kan een storing snel worden opgelost.',
    },
    points: [
      { icon: 'i-eye', title: 'Monitoring', text: 'Opwek en verbruik in de app, zodat afwijkingen snel opvallen.' },
      { icon: 'i-bolt', title: 'Storingen', text: 'Geeft de omvormer een foutmelding? Neem contact op, dan zoeken wij de oorzaak.' },
      { icon: 'i-check', title: 'Controle', text: 'Een controle van panelen, bekabeling en omvormer op aanvraag.' },
      { icon: 'i-phone', title: 'Eén aanspreekpunt', text: 'U belt of mailt met vragen; wij weten welk systeem u heeft.' },
    ],
    productCats: [],
    faq: [
      { q: 'Moeten zonnepanelen worden schoongemaakt?', a: 'In Nederland spoelt regen de meeste panelen voldoende schoon. Ziet u een duidelijke daling in opbrengst, neem dan contact op.' },
      { q: 'Doen jullie ook onderhoud aan systemen die jullie niet hebben geplaatst?', a: 'Neem contact op en vertel welk systeem u heeft; dan laten wij weten of wij kunnen helpen.' },
    ],
  },
  {
    slug: 'dakscan',
    nav: 'Gratis dakscan',
    metaTitle: 'Gratis dakscan voor zonnepanelen | Solvanta Energy',
    description:
      'Vraag een gratis dakscan aan: binnen twee werkdagen een legplan met verwachte opbrengst en een vaste prijs.',
    hero: {
      label: 'Gratis dakscan',
      title: 'Eerst weten, ',
      italic: 'dan beslissen.',
      lead: 'Binnen twee werkdagen ontvangt u een dakscan met legplan, verwachte opbrengst en een vaste prijs. Gratis en zonder verplichtingen.',
      img: '/img/ref-4.webp',
    },
    intro: {
      title: 'Wat u ',
      italic: 'van ons krijgt.',
      text: 'Op basis van luchtfoto’s, uw jaarverbruik en een check van de meterkast maken wij een legplan. U ziet hoeveel panelen er passen, wat ze naar verwachting opwekken en wat het kost.',
    },
    points: [
      { icon: 'i-sun', title: 'Legplan', text: 'Waar de panelen komen, met de ligging en schaduw op uw dak.' },
      { icon: 'i-bolt', title: 'Verwachte opbrengst', text: 'Een schatting van de jaaropbrengst en hoeveel u daarvan zelf gebruikt.' },
      { icon: 'i-check', title: 'Vaste prijs', text: 'Eén prijs voor materialen en installatie. U betaalt pas na akkoord.' },
      { icon: 'i-clock', title: 'Binnen twee werkdagen', text: 'Na uw aanvraag ontvangt u de dakscan binnen twee werkdagen.' },
    ],
    productCats: [],
    faq: [
      { q: 'Kost de dakscan iets?', a: 'Nee. De dakscan is gratis en verplicht u tot niets.' },
      { q: 'Moet er iemand bij mij langskomen?', a: 'Voor de eerste scan niet: wij werken met luchtfoto’s en uw gegevens. Vóór de installatie controleren wij de situatie ter plaatse.' },
    ],
  },
];

export const findService = (slug: string) => services.find((s) => s.slug === slug);
