const LABELS: Record<string, string> = {
  W: 'Win',
  D: 'Draw',
  L: 'Loss'
};

export default function FormPills({ form }: { form: string }) {
  const chars = String(form || '').toUpperCase().replace(/[^WDL]/g, '').split('');
  if (!chars.length) return null;

  return (
    <span className="form-pills">
      {chars.map((ch, index) => (
        <span key={`${ch}-${index}`} className={`form-pill form-pill--${ch}`} title={LABELS[ch] || ch}>
          {ch}
        </span>
      ))}
    </span>
  );
}
