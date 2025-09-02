import { plainToInstance } from 'class-transformer';

/**
 * Berechnet eine Pyramiden-Formation aus einer Gesamtanzahl an Cups.
 * Beispiel:
 * 10 -> [4,3,2,1]
 * 6  -> [3,2,1]
 * 21 -> [6,5,4,3,2,1]
 */
export function generateFormation(cupCount: number): number[] {
  const formation: number[] = [];
  let rowSize = Math.floor(Math.sqrt(cupCount * 2));
  // Start mit der maximalen Reihe (nähert sich durch Dreiecks-Zahlen)

  while (cupCount > 0 && rowSize > 0) {
    const use = Math.min(rowSize, cupCount);
    formation.push(use);
    cupCount -= use;
    rowSize--;
  }

  return formation;
}
export function transformResponse<T, V>(cls: new () => T, data: V): T {
  return plainToInstance(cls, data, { excludeExtraneousValues: true });
}
