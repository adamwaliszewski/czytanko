/**
 * Dzielenie wyrazów algorytmem Lianga (wzorce w formacie „hyphen” z LibreOffice).
 * Używane tylko jako sygnał ostrzegawczy w rundzie startowej (spec §7).
 */
export class WzorceLianga {
  private readonly wzorce = new Map<string, number[]>();
  private maksDlugosc = 0;

  constructor(
    tekst: string,
    readonly minLewy = 2,
    readonly minPrawy = 2,
  ) {
    for (const linia of tekst.split(/\r?\n/).slice(1)) {
      const w = linia.trim();
      if (!w || w.startsWith('%') || /^[A-Z]/.test(w)) continue;
      const litery = w.replace(/\d/g, '');
      const wagi: number[] = new Array(litery.length + 1).fill(0);
      let i = 0;
      for (const znak of w) {
        if (/\d/.test(znak)) wagi[i] = Number(znak);
        else i++;
      }
      this.wzorce.set(litery, wagi);
      this.maksDlugosc = Math.max(this.maksDlugosc, litery.length);
    }
  }

  /** Pozycje podziału (liczba znaków przed myślnikiem). */
  podzial(slowo: string): number[] {
    const s = `.${slowo}.`;
    const wagi = new Array(s.length + 1).fill(0);
    for (let i = 0; i < s.length; i++) {
      for (let d = 1; d <= this.maksDlugosc && i + d <= s.length; d++) {
        const w = this.wzorce.get(s.slice(i, i + d));
        if (!w) continue;
        w.forEach((v, j) => {
          if (v > wagi[i + j]) wagi[i + j] = v;
        });
      }
    }
    const pozycje: number[] = [];
    for (let p = this.minLewy; p <= slowo.length - this.minPrawy; p++) {
      if (wagi[p + 1] % 2 === 1) pozycje.push(p);
    }
    return pozycje;
  }
}
