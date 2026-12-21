import { SiteFrame } from '@/components/site/SiteFrame';
import { FaqSection, PhotoHero, PointsSection, ServiceTiles } from '@/components/site/pages/blocks';

export const metadata = {
  title: { absolute: 'Diensten — Zonnepanelen, batterijen, laadpalen en onderhoud | Solvanta Energy' },
  description: 'Zonnepanelen, thuisbatterijen, omvormers, laadpalen, zakelijke installaties, onderhoud en een gratis dakscan in de Randstad.',
  alternates: { canonical: '/diensten' },
};

export default function Page() {
  return (
    <SiteFrame page="services" darkHero>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main">
        <PhotoHero id="svc-title" label="Diensten" title="Alles voor " italic="uw eigen zon."
          lead="Van een gratis dakscan tot panelen, batterij, laadpaal en nazorg. Eén aanspreekpunt, eigen monteurs en een vaste prijs."
          img="/img/ref-1.webp">
          <a className="btn btn--ghost" href="/producten">Naar de webwinkel</a>
        </PhotoHero>
        <ServiceTiles title="Kies waar u " italic="mee wilt beginnen." label="Overzicht" className="svc-more--top" />
        <PointsSection id="svc-points-title" label="Zo werken wij" title="Eén partij, " italic="van dak tot app."
          text="Wie de offerte bespreekt, weet wie er op uw dak staat. Zo houden wij het overzichtelijk."
          points={[
            { icon: 'i-eye', title: 'Dakscan', text: 'Binnen twee werkdagen een legplan met verwachte opbrengst en een vaste prijs.' },
            { icon: 'i-check', title: 'Akkoord', text: 'U betaalt pas nadat u de definitieve offerte heeft goedgekeurd.' },
            { icon: 'i-shield', title: 'Installatie', text: 'Door onze eigen monteurs, meestal binnen één werkdag.' },
            { icon: 'i-bolt', title: 'Nazorg', text: 'Live inzicht in de app; afwijkingen vallen snel op.' },
          ]} />
        <FaqSection id="svc-faq-title" faq={[
          { q: 'In welke regio’s werken jullie?', a: 'Wij installeren in en rond Amsterdam, Rotterdam, Utrecht en Den Haag. Twijfelt u of uw adres binnen ons werkgebied valt? Neem gerust contact op.' },
          { q: 'Kan ik direct online bestellen?', a: 'U stelt online uw pakket samen en verstuurt een aanvraag. Een adviseur controleert of alles past bij uw dak en meterkast. U betaalt pas nadat u de definitieve offerte heeft goedgekeurd.' },
        ]} />
      </main>
    </SiteFrame>
  );
}
