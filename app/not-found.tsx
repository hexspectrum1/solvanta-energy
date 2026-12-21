import { SiteFrame } from '@/components/site/SiteFrame';
import NotFoundBody from '@/components/site/generated/NotFoundBody';

export const metadata = {
  title: { absolute: 'Pagina niet gevonden — Solvanta Energy' },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteFrame page="404">
      <NotFoundBody />
    </SiteFrame>
  );
}
