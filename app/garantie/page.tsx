import { SiteFrame } from '@/components/site/SiteFrame';
import { LegalPage } from '@/components/site/pages/LegalPage';

export const metadata = {
  title: { absolute: 'Garantie — Solvanta Energy' },
  description: 'Garantie op zonnepanelen, omvormers, thuisbatterijen, laadpalen en installatiewerk van Solvanta Energy.',
  alternates: { canonical: '/garantie' },
};

export default function Page() {
  return (
    <SiteFrame page="legal">
      <LegalPage title="Garantie" crumb="Garantie" lead="Laatst bijgewerkt: 21-12-2026. Wat u van ons mag verwachten als er iets niet werkt zoals het hoort."
        sections={[
          { id: 'product', title: 'Productgarantie', body: (
            <>
              <p>Op zonnepanelen geldt 25 jaar productgarantie, op omvormers en thuisbatterijen 10 jaar. De garantietermijn per product staat bij het product in de webwinkel en in uw offerte; bij verschil geldt de offerte.</p>
              <p>De productgarantie wordt gegeven door de fabrikant. Wij regelen de afhandeling voor u: u hoeft zelf geen contact op te nemen met de fabrikant.</p>
            </>
          ) },
          { id: 'installatie', title: 'Garantie op installatiewerk', body: <p>Op het werk van onze monteurs, zoals bevestiging, bekabeling en aansluiting, geldt de garantietermijn die in uw offerte staat.</p> },
          { id: 'wettelijk', title: 'Wettelijke rechten', body: <p>Naast deze garantie heeft u altijd uw wettelijke rechten: een product moet doen wat u er redelijkerwijs van mag verwachten. Deze garantie beperkt die rechten niet.</p> },
          { id: 'niet', title: 'Wat niet onder de garantie valt', body: (
            <ul>
              <li>Schade door extern geweld, zoals storm, hagel boven de opgegeven waarde of vallende voorwerpen;</li>
              <li>Wijzigingen of reparaties door anderen dan Solvanta;</li>
              <li>Gebruik dat niet past bij de handleiding van de fabrikant.</li>
            </ul>
          ) },
          { id: 'melden', title: 'Een probleem melden', body: <p>Ziet u een storing of een opvallend lagere opbrengst in de app? Bel <a href="tel:+31200000000">+31 20 000 0000</a> of mail <a href="mailto:info@solvanta.example">info@solvanta.example</a>. Vermeld uw adres en, als u die heeft, een foto van de foutmelding.</p> },
        ]} />
    </SiteFrame>
  );
}
