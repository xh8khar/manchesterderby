import { useEffect, useState } from 'react';
import { countdownText } from '../lib/format';

export default function Countdown({ iso }: { iso: string }) {
  const [text, setText] = useState('Upcoming');

  useEffect(() => {
    const update = () => setText(countdownText(iso));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, [iso]);

  return <time dateTime={iso}>{text}</time>;
}
