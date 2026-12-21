// The page shell (icon sprite, header, menu, footer, cart drawer, dialogs) is now
// server-rendered by components/site/SiteFrame.tsx. This only marks the active nav item.
export function markActiveNav(page) {
  document.querySelectorAll(`[data-nav="${page}"]`).forEach((a) => {
    a.classList.add('is-active');
    a.setAttribute('aria-current', 'page');
  });
}
