import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatClassName(base: string, modifiers: Record<string, boolean>) {
  const activeModifiers = Object.entries(modifiers)
    .filter(([_, active]) => active)
    .map(([name]) => `${base}--${name}`);

  return cn(base, ...activeModifiers);
}
