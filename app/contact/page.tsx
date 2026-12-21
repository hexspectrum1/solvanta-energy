import { SiteFrame } from '@/components/site/SiteFrame';
import Body from '@/components/site/generated/ContactBody';

export const metadata = {
  title: { absolute: 'Gratis offerte en contact — Solvanta Energy' },
  description: 'Vraag in drie korte stappen een gratis offerte aan voor zonnepanelen, een thuisbatterij of een laadpaal. Reactie binnen twee werkdagen.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return (
    <SiteFrame page="contact" darkHero>
      <Body />
    </SiteFrame>
  );
}
