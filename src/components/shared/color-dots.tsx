type Color = { id: string; name: string; hex: string };

export function ColorDots({
  colors,
  max = 4,
}: {
  colors: Color[];
  max?: number;
}) {
  if (colors.length === 0) return null;

  const visible = colors.slice(0, max);
  const extra = colors.length - visible.length;

  return (
    <ul aria-label="Available colours" className="flex items-center gap-1.5">
      {visible.map((color) => (
        <li key={color.id}>
          <span
            title={color.name}
            style={{ backgroundColor: color.hex }}
            className="block size-3.5 rounded-full ring-1 ring-black/15"
          />
          <span className="sr-only">{color.name}</span>
        </li>
      ))}
      {extra > 0 && (
        <li className="text-[11px] text-muted-foreground">+{extra}</li>
      )}
    </ul>
  );
}
