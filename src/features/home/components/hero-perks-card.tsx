import { heroPerks } from "@/config/site-config";

export function HeroPerksCard() {
  return (
    <ul className="grid grid-cols-2 gap-4 rounded-2xl bg-background/80 p-4 shadow-lg supports-backdrop-filter:backdrop-blur hover:bg-background md:w-60 md:grid-cols-1 md:gap-3 transition-all duration-500 select-none">
      {heroPerks.map(({ title, description, icon: Icon }) => (
        <li key={title} className="flex items-center gap-3">
          <Icon className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
          <div className="min-w-0">
            <p className="text-sm font-medium leading-tight">{title}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}