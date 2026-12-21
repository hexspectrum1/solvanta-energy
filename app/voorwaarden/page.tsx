import { SiteFrame } from '@/components/site/SiteFrame';
import Body from '@/components/site/generated/TermsBody';

export const metadata = {
  title: { absolute: 'Algemene voorwaarden — Solvanta Energy' },
  description: 'Algemene voorwaarden voor aanvragen, offertes, levering en installatie door Solvanta Energy.',
  alternates: { canonical: '/voorwaarden' },
};

export default function Page() {
  return (
    <SiteFrame page="legal">
      <Body />
    </SiteFrame>
  );
}
