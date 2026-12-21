import { SiteFrame } from '@/components/site/SiteFrame';
import { LegalPage } from '@/components/site/pages/LegalPage';

export const metadata = {
  title: { absolute: 'Cookieverklaring — Solvanta Energy' },
  description: 'Welke gegevens deze website in uw browser opslaat en waarom. Geen tracking- of advertentiecookies.',
  alternates: { canonical: '/cookies' },
};

export default function Page() {
  return (
    <SiteFrame page="legal">
      <LegalPage title="Cookieverklaring" crumb="Cookies" lead="Laatst bijgewerkt: 21-12-2026. Deze website plaatst geen tracking- of advertentiecookies."
        sections={[
          { id: 'kort', title: 'In het kort', body: <p>Wij gebruiken geen analytische, tracking- of advertentiecookies en tonen daarom geen cookiemelding. Wij slaan alleen op wat nodig is om de website te laten werken.</p> },
          { id: 'wat', title: 'Wat wij opslaan', body: (
            <ul>
              <li><b>solvanta-cart</b> (localStorage): de producten in uw winkelwagen. Blijft in uw eigen browser tot u de winkelwagen leegmaakt of uw browsergegevens wist. Wordt pas naar ons verstuurd als u een aanvraag indient.</li>
              <li><b>sv-nav</b> (sessionStorage): onthoudt kort dat u binnen de website naar een andere pagina gaat, voor de overgangsanimatie. Verdwijnt als u het tabblad sluit.</li>
            </ul>
          ) },
          { id: 'derden', title: 'Diensten van derden', body: <p>Klikt u op de WhatsApp-knop, dan opent WhatsApp; daarvoor geldt het privacybeleid van WhatsApp. Lettertypen en afbeeldingen worden vanaf onze eigen server geladen.</p> },
          { id: 'wijzigingen', title: 'Als dit verandert', body: <p>Gaan wij in de toekomst cookies gebruiken die niet strikt noodzakelijk zijn, zoals voor statistieken, dan vragen wij eerst uw toestemming en passen wij deze verklaring aan.</p> },
          { id: 'beheren', title: 'Zelf verwijderen', body: <p>U kunt opgeslagen gegevens altijd zelf wissen via de instellingen van uw browser. Uw winkelwagen is dan leeg.</p> },
          { id: 'contact-cookies', title: 'Contact', body: <p>Vragen? Mail naar <a href="mailto:info@solvanta.example">info@solvanta.example</a> of lees onze <a href="/privacy">privacyverklaring</a>.</p> },
        ]} />
    </SiteFrame>
  );
}
