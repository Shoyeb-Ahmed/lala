/**
 * Simple deterministic random number generator using a seed
 */
export class SeededRandom {
  private seed: number;

  constructor(seed: string | number) {
    this.seed = typeof seed === 'string' ? this.hashString(seed) : seed;
  }

  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }

  /**
   * Generate a pseudo-random float between 0 and 1
   */
  random(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  /**
   * Generate a pseudo-random integer between min (inclusive) and max (exclusive)
   */
  randInt(min: number, max: number): number {
    return Math.floor(this.random() * (max - min)) + min;
  }

  /**
   * Pick a random element from an array
   */
  choice<T>(array: T[]): T {
    return array[this.randInt(0, array.length)];
  }

  /**
   * Shuffle an array in place
   */
  shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = this.randInt(0, i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  /**
   * Sample k elements from array without replacement
   */
  sample<T>(array: T[], k: number): T[] {
    const shuffled = this.shuffle(array);
    return shuffled.slice(0, Math.min(k, shuffled.length));
  }
}

/**
 * Generate a deterministic seed from filters and timestamp
 */
export const generateSeed = (filters: any, counter: number = 0): string => {
  const filterStr = JSON.stringify(filters, Object.keys(filters).sort());
  const timestamp = Math.floor(Date.now() / 1000); // Unix timestamp in seconds
  return `${filterStr}-${timestamp}-${counter}`;
};