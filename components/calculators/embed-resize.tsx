'use client';

import { useEffect } from 'react';

// Tells the host page how tall the embedded calculator is, so the iframe can grow and shrink with the
// results (the embed code includes a small listener for this message).
export function EmbedResize() {
  useEffect(() => {
    if (window.parent === window) return;
    const send = () => window.parent.postMessage({ ayudawatch: 'resize', height: document.documentElement.scrollHeight }, '*');
    send();
    const ro = new ResizeObserver(send);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);
  return null;
}
