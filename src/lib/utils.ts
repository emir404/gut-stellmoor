/** Tiny class-name joiner — keeps the dep surface lean (no clsx/tw-merge). */
export function cn(
  ...parts: Array<string | false | null | undefined>
): string {
  return parts.filter(Boolean).join(" ");
}
