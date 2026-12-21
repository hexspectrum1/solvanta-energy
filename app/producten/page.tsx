import { SiteFrame } from '@/components/site/SiteFrame';
import Body from '@/components/site/generated/ShopBody';

export const metadata = {
  title: { absolute: 'Webwinkel — Zonnepanelen, batterijen en laadpalen | Solvanta Energy' },
  description: 'Zonnepanelen, thuisbatterijen, omvormers, laadpalen en complete pakketten, inclusief installatie in de Randstad. U betaalt pas na akkoord.',
  alternates: { canonical: '/producten' },
};

export default function Page() {
  return (
    <SiteFrame page="shop" darkHero>
      <Body />
    </SiteFrame>
  );
}
