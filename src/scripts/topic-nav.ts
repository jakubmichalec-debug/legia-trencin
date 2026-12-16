/**
 * Highlights the link of the topic currently in view in the sticky "jump to" bar
 * and slides the red indicator under it. Without this script the bar is plain anchors.
 */
const ACTIVE_LINE = 0.35; // a topic is "current" once its top passes 35% of the viewport

function initTopicNav(): void {
  const nav = document.querySelector<HTMLElement>('[data-topic-nav]');
  const bar = nav?.querySelector<HTMLElement>('[data-topic-bar]');
  if (!nav || !bar) return;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('[data-topic-link]')];
  const sections = links
    .map((link) => document.getElementById(link.dataset.topicLink ?? ''))
    .filter((el): el is HTMLElement => el !== null);
  if (sections.length === 0) return;

  let current = '';
  const moveBar = (link: HTMLAnchorElement) => {
    const navBox = nav.querySelector<HTMLElement>('.tnav__inner')?.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    if (!navBox) return;
    bar.style.setProperty('--x', `${box.left - navBox.left}px`);
    bar.style.setProperty('--w', String(box.width));
  };

  // Scrolls only the bar sideways (scrollIntoView would cancel a smooth page scroll).
  const list = nav.querySelector<HTMLElement>('.tnav__list');
  const keepInView = (link: HTMLAnchorElement) => {
    if (!list) return;
    const left = link.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + link.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: Math.max(0, left - 16) });
    }
  };

  const update = () => {
    const line = window.innerHeight * ACTIVE_LINE;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) active = section;
    }
    if (active.id === current) return;
    current = active.id;
    for (const link of links) {
      const isActive = link.dataset.topicLink === current;
      link.setAttribute('aria-current', String(isActive));
      if (isActive) {
        moveBar(link);
        keepInView(link);
      }
    }
  };

  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => {
    current = '';
    schedule();
  });
  list?.addEventListener('scroll', () => {
    const activeLink = links.find((l) => l.dataset.topicLink === current);
    if (activeLink) moveBar(activeLink);
  }, { passive: true });
  update();
  requestAnimationFrame(() => nav.classList.add('is-ready'));
}

initTopicNav();
