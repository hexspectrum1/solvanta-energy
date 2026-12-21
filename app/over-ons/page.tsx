import { SiteFrame } from '@/components/site/SiteFrame';
import Body from '@/components/site/generated/AboutBody';

export const metadata = {
  title: { absolute: 'Over ons — Solvanta Energy' },
  description: 'Solvanta Energy is sinds 2018 installateur van zonnepanelen en thuisbatterijen in Amsterdam, Rotterdam, Utrecht en Den Haag. Eigen monteurs, vaste prijzen.',
  alternates: { canonical: '/over-ons' },
};

export default function Page() {
  return (
    <SiteFrame page="about" darkHero>
      <Body />
    </SiteFrame>
  );
}
