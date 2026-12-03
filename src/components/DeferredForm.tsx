'use client';

import { useEffect, useRef, useState } from 'react';

/** External forms mount near the viewport, never during the initial server render. */
export function DeferredForm({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!frame.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setActive(true); observer.disconnect(); }
    }, { rootMargin: '200px' });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={frame} className="external-form">
    {!loaded && <div className="external-form-status" role="status">
      <p>{active ? 'Loading the form… If it is slow or unavailable, use the direct link above.' : 'The form loads when you reach this section.'}</p>
      {!active && <button type="button" className="text-link" onClick={() => setActive(true)}>Load form here</button>}
    </div>}
    {active && <iframe src={src} title={title} onLoad={() => setLoaded(true)} />}
  </div>;
}
