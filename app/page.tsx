import { preload } from 'react-dom';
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
  // First hero frame: fetched with the HTML so the canvas has something to draw immediately.
  preload('/frames/frame_0001.webp', { as: 'image', fetchPriority: 'high' });
  return (
    <SiteFrame page="home">
      <HomeBody />
    </SiteFrame>
  );
}
