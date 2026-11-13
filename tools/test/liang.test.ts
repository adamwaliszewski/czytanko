import { describe, expect, it } from 'vitest';
import { WzorceLianga } from '../lib/liang.js';

describe('spec §7 – algorytm Lianga', () => {
  it('stosuje wzorce z wagami i minimalne długości końcówek', () => {
    // klasyczny przykład: „hy3ph”, „he2n”, „hena4”, „hen5at”, „1na”, „n2at”, „1tio”, „2io”, „o2n”
    const w = new WzorceLianga('UTF-8\nhy3ph\nhe2n\nhena4\nhen5at\n1na\nn2at\n1tio\n2io\no2n\n');
    expect(w.podzial('hyphenation')).toEqual([2, 6]);
  });
});
