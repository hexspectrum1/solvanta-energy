import { SiteFrame } from '@/components/site/SiteFrame';
import { LegalPage } from '@/components/site/pages/LegalPage';

export const metadata = {
  title: { absolute: 'Herroepingsrecht en retour — Solvanta Energy' },
  description: 'Uw bedenktijd van 14 dagen, hoe u een overeenkomst ontbindt en het modelformulier voor herroeping.',
  alternates: { canonical: '/herroeping' },
};

export default function Page() {
  return (
    <SiteFrame page="legal">
      <LegalPage title="Herroeping en retour" crumb="Herroeping" lead="Laatst bijgewerkt: 21-12-2026. Uw bedenktijd als u als consument op afstand een overeenkomst met ons sluit."
        sections={[
          { id: 'aanvraag', title: 'Een aanvraag is nog geen koop', body: <p>Via de website verstuurt u een aanvraag. Daarmee koopt u nog niets en betaalt u niets. Een overeenkomst ontstaat pas als u onze definitieve offerte heeft goedgekeurd.</p> },
          { id: 'bedenktijd', title: 'Bedenktijd van 14 dagen', body: <p>Sluit u de overeenkomst op afstand, bijvoorbeeld door een offerte per e-mail goed te keuren, dan heeft u als consument 14 dagen bedenktijd. Bij een overeenkomst voor levering en installatie gaat de bedenktijd in op de dag na ontvangst van de producten; bij een losse dienst op de dag na het sluiten van de overeenkomst.</p> },
          { id: 'eerder', title: 'Eerder beginnen met de installatie', body: <p>Wilt u dat wij binnen de bedenktijd al installeren, dan vragen wij daar uitdrukkelijk uw toestemming voor. Herroept u daarna, dan betaalt u een evenredig deel voor het werk dat al is gedaan.</p> },
          { id: 'hoe', title: 'Hoe u herroept', body: <p>Laat het ons binnen de bedenktijd ondubbelzinnig weten, bijvoorbeeld per e-mail aan <a href="mailto:info@solvanta.example">info@solvanta.example</a>. U mag daarvoor het modelformulier hieronder gebruiken, maar dat hoeft niet.</p> },
          { id: 'terugbetaling', title: 'Terugbetaling en retour', body: <p>Wij betalen wat u al heeft betaald binnen 14 dagen na uw herroeping terug, met hetzelfde betaalmiddel. Zijn er al producten geleverd maar nog niet geïnstalleerd, dan halen wij die in overleg bij u op.</p> },
          { id: 'formulier', title: 'Modelformulier voor herroeping', body: (
            <>
              <p>Vul dit formulier alleen in als u de overeenkomst wilt herroepen.</p>
              <ul>
                <li>Aan: Solvanta Energy B.V., Amsterdam, info@solvanta.example</li>
                <li>Ik deel u hierbij mee dat ik onze overeenkomst betreffende de levering/installatie van de volgende producten/dienst herroep: …</li>
                <li>Besteld op / ontvangen op: …</li>
                <li>Naam en adres: …</li>
                <li>Datum en (alleen bij een papieren formulier) handtekening: …</li>
              </ul>
            </>
          ) },
        ]} />
    </SiteFrame>
  );
}
