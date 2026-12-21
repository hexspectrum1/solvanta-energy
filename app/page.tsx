import { SiteFrame } from '@/components/site/SiteFrame';
import HomeBody from '@/components/site/generated/HomeBody';

export const metadata = {
  title: { absolute: 'Solvanta Energy — Zonnepanelen, thuisbatterijen en installatie in de Randstad' },
  openGraph: {
    title: 'Solvanta Energy — Van zonlicht naar stopcontact',
    description: 'Zonnepanelen, thuisbatterijen en installatie in de Randstad.',
  },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  // First hero frame, fetched with the HTML so the canvas has something to draw at once.
  // The media queries match hero.js: upright phones/tablets use the portrait cut.
  const portrait = '(orientation: portrait) and (max-width: 1100px)';
  return (
    <SiteFrame page="home">
      <link rel="preload" as="image" href="/frames/p/frame_0001.webp" media={portrait} fetchPriority="high" />
      <link rel="preload" as="image" href="/frames/frame_0001.webp" media={`not all and ${portrait}`} fetchPriority="high" />
      <HomeBody />
    </SiteFrame>
  );
}
