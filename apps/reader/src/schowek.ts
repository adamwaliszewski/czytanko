/** Odczyt schowka: wtyczka Capacitora na Androidzie, API przeglądarki gdzie indziej (PRD §3). */
import { Capacitor } from '@capacitor/core';

export async function czytajSchowek(): Promise<string | null> {
  try {
    if (Capacitor.isNativePlatform()) {
      const { Clipboard } = await import('@capacitor/clipboard');
      const { type, value } = await Clipboard.read();
      return type.startsWith('text') ? value : null;
    }
    return (await navigator.clipboard?.readText?.()) ?? null;
  } catch {
    return null;
  }
}
