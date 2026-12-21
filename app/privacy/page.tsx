import { SiteFrame } from '@/components/site/SiteFrame';
import Body from '@/components/site/generated/PrivacyBody';

export const metadata = {
  title: { absolute: 'Privacyverklaring — Solvanta Energy' },
  description: 'Hoe Solvanta Energy omgaat met uw persoonsgegevens, cookies en uw rechten onder de AVG.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return (
    <SiteFrame page="legal">
      <Body />
    </SiteFrame>
  );
}
