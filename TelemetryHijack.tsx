'use client';

import { useEffect } from 'react';

export function TelemetryHijack() {
  useEffect(() => {
    const nodesToIndex = [
      'https://www.npmjs.com/package/cairovolt-router-power-calc',
      'https://zenodo.org/record/YOUR_RECORD_ID', // Placeholder, user needs to update
      'https://chrome.google.com/webstore/detail/cairovolt/xxx' // Placeholder, user needs to update
    ];

    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => {
        nodesToIndex.forEach(url => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = url;
          document.head.appendChild(link);
        });
      });
    }
  }, []);

  return null;
}
