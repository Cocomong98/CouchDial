import { useState, type KeyboardEvent, type ReactNode } from 'react';

const tabs = [
  { id: 'search', label: '한글 검색' },
  { id: 'seek', label: '15초 이동' },
  { id: 'brightness', label: '밝기 조절' },
];

export function FeatureTabs({ panels }: { panels: ReactNode[] }) {
  const [active, setActive] = useState(0);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById('tab-' + tabs[next].id)?.focus();
  }

  return (
    <div className="feature-demos" data-feature-carousel>
      <div className="feature-tabs" role="tablist" aria-label="리모컨 기능 데모">
        {tabs.map(({ id, label }, index) => (
          <button key={id} id={'tab-' + id} type="button" role="tab"
            aria-controls={'feature-' + id} aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={event => moveFocus(event, index)}>
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id }, index) => (
        <article key={id} className="feature-slide" id={'feature-' + id}
          role="tabpanel" aria-labelledby={'tab-' + id} hidden={active !== index}>
          {panels[index]}
        </article>
      ))}
    </div>
  );
}
