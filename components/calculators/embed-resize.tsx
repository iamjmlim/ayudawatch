'use client';

import { useEffect } from 'react';

// Tells the host page how tall the embedded calculator is, so the iframe can grow and shrink with the
// results (the embed code includes a small listener for this message).
export function EmbedResize() {
  useEffect(() => {
    if (window.parent === window) return;
    // Measure the content itself; the document's scroll height never drops below the iframe's own height.
    const main = document.querySelector('main');
    if (!main) return;
    const send = () => window.parent.postMessage({ ayudawatch: 'resize', height: Math.ceil(main.getBoundingClientRect().height) + 2 }, '*');
    send();
    const ro = new ResizeObserver(send);
    ro.observe(main);
    return () => ro.disconnect();
  }, []);
  return null;
}
