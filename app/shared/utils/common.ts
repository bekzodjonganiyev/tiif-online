export function formatPhone(unformatted: string): string | undefined {
  if (!unformatted) return
  // Remove all non-digits (+ excluded)
  const digits = unformatted.replace(/[^\d+]/g, "")

  // Match +998 XX XXX XX XX
  const match = digits.match(/^\+?998(\d{2})(\d{3})(\d{2})(\d{2})$/)

  if (!match) return unformatted // return original if format invalid

  const [, code, part1, part2, part3] = match
  return `+998 ${code} ${part1} ${part2} ${part3}`
}

export const showInSeconds = (h: number, m: number, s: number) => h * 3600 + m * 60 + s

export const secondsToHMS = (totalSeconds: number): { h: number; m: number; s: number } => {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return { h, m, s }
}
