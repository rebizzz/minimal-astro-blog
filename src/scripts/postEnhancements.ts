function addHeadingAnchors(container: Element) {
  container.querySelectorAll<HTMLElement>('h2[id], h3[id]').forEach((heading) => {
    if (heading.querySelector('.heading-anchor')) return;
    const anchor = document.createElement('a');
    anchor.className = 'heading-anchor';
    anchor.href = `#${heading.id}`;
    anchor.setAttribute('aria-label', `Link to ${heading.textContent}`);
    anchor.textContent = '#';
    heading.appendChild(anchor);
  });
}

function addCopyButtons(container: Element) {
  container.querySelectorAll<HTMLPreElement>('pre').forEach((pre) => {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent ?? pre.textContent ?? '';
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = 'Copy'), 1500);
      } catch {
        btn.textContent = 'Failed';
      }
    });
    pre.appendChild(btn);
  });
}

function initTocScrollSpy() {
  const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')];
  if (tocLinks.length === 0) return;

  const headings = tocLinks
    .map((link) => document.getElementById(link.dataset.tocLink || ''))
    .filter((el): el is HTMLElement => Boolean(el));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        tocLinks.forEach((link) =>
          link.classList.toggle('active', link.dataset.tocLink === entry.target.id),
        );
      }
    },
    { rootMargin: '0px 0px -70% 0px', threshold: 0.1 },
  );

  headings.forEach((el) => observer.observe(el));
}

function initFootnotePopovers(container: Element) {
  const popover = document.getElementById('footnote-popover');
  if (!popover) return;

  let hideTimer: number | undefined;

  const show = (anchor: HTMLAnchorElement) => {
    const href = anchor.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    clearTimeout(hideTimer);
    const clone = target.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[data-footnote-backref]').forEach((b) => b.remove());
    popover.innerHTML = clone.innerHTML;
    popover.hidden = false;

    const rect = anchor.getBoundingClientRect();
    popover.style.top = `${rect.bottom + window.scrollY + 8}px`;
    popover.style.left = `${Math.min(
      Math.max(12, rect.left + window.scrollX - 120),
      window.innerWidth - 332,
    )}px`;
  };

  const scheduleHide = () => {
    hideTimer = window.setTimeout(() => {
      popover.hidden = true;
    }, 180);
  };

  container.querySelectorAll<HTMLAnchorElement>('a[data-footnote-ref]').forEach((anchor) => {
    anchor.addEventListener('mouseenter', () => show(anchor));
    anchor.addEventListener('focus', () => show(anchor));
    anchor.addEventListener('mouseleave', scheduleHide);
    anchor.addEventListener('blur', scheduleHide);
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      show(anchor);
    });
  });

  popover.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  popover.addEventListener('mouseleave', scheduleHide);
}

export function initPostEnhancements() {
  const content = document.querySelector('.post-content');
  if (!content) return;
  addHeadingAnchors(content);
  addCopyButtons(content);
  initTocScrollSpy();
  initFootnotePopovers(content);
}
