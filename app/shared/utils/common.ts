export const capitalize = (str: string): string => (str ? str.charAt(0).toUpperCase() + str.slice(1) : "")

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

export const fullName = (n: string, sn: string, separator = " ") => {
  const name: string = capitalize(n?.trim())
  const surname: string = capitalize(sn?.trim())

  return `${name}${separator}${surname}`.trim()
}

export const readFileAsync = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
