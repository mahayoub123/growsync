const palette = ['bg-brand-600', 'bg-brand-400', 'bg-brand-800', 'bg-brand-500'];

export default function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const color = palette[name.length % palette.length];
  return (
    <span aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={`grid shrink-0 place-items-center rounded-full font-bold text-white ${color}`}>{initials}</span>
  );
}
