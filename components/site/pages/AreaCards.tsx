import { areas } from '@/lib/site/content/areas';

export function AreaCards({ current }: { current?: string }) {
  return (
    <ul className="area-cards svc-areas">
      {areas.map((a) => (
        <li key={a.slug} className="area-card" data-reveal="">
          <a href={`/werkgebied/${a.slug}`} aria-current={a.slug === current ? 'page' : undefined}>
            <svg aria-hidden="true"><use href="#i-pin" /></svg>
            <b>{a.city}</b>
            <span>{a.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
