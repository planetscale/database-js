const decoder = new TextDecoder('utf-8')

export function decodeUtf8(text: string | null | undefined): string {
  return text ? decoder.decode(uint8Array(text)) : ''
}

export function hex(text: string): string {
  const digits = bytes(text).map((b) => b.toString(16).padStart(2, '0'))
  return `0x${digits.join('')}`
}

export function uint8Array(text: string): Uint8Array {
  const result = new Uint8Array(text.length)
  for (let i = 0; i < text.length; i++) {
    result[i] = text.charCodeAt(i)
  }
  return result
}

function bytes(text: string): number[] {
  return text.split('').map((c) => c.charCodeAt(0))
}
