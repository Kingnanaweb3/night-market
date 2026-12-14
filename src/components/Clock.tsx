'use client';

import { useEffect, useState } from 'react';

/** The stall's own clock. Real time, because being open at 3am is the point. */
export function Clock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return <span className="clock mono">{now ?? '--:--'}</span>;
}
