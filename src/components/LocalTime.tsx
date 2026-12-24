import { useEffect, useState } from 'react';
import { formatDate, type DateMode } from '../lib/format';

export default function LocalTime({ iso, mode = 'datetime' }: { iso: string; mode?: DateMode }) {
  const [text, setText] = useState(() => formatDate(iso, mode, 'UTC'));

  useEffect(() => {
    setText(formatDate(iso, mode));
  }, [iso, mode]);

  return <time dateTime={iso}>{text}</time>;
}
