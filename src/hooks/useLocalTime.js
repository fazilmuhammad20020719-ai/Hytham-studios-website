import { useEffect, useState } from 'react';

/** Live HH:MM for a time zone, refreshed every 30 s. */
export default function useLocalTime(tz) {
  const fmt = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, [tz]); // eslint-disable-line react-hooks/exhaustive-deps
  return time;
}
