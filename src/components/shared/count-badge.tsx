export function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;

  return (
    <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-primary aspect-square text-[10px] font-semibold leading-4 text-primary-foreground">
      {count > 99 ? "99+" : count}
    </span>
  );
}
