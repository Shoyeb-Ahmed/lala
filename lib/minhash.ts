/**
 * Simple MinHash implementation for text similarity
 */
export class MinHash {
  private hashes: number[];
  private hashCount: number;

  constructor(hashCount: number = 64) {
    this.hashCount = hashCount;
    this.hashes = new Array(hashCount).fill(Infinity);
  }

  /**
   * Simple hash function
   */
  private hash(text: string, seed: number): number {
    let hash = seed;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }

  /**
   * Generate shingles (n-grams) from text
   */
  private getShingles(text: string, n: number = 2): Set<string> {
    const shingles = new Set<string>();
    const normalized = text.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, '');
    const words = normalized.split(/\s+/).filter(w => w.length > 0);
    
    for (let i = 0; i <= words.length - n; i++) {
      shingles.add(words.slice(i, i + n).join(' '));
    }
    
    return shingles;
  }

  /**
   * Update the MinHash with text
   */
  update(text: string): void {
    const shingles = this.getShingles(text);
    
    for (const shingle of shingles) {
      for (let i = 0; i < this.hashCount; i++) {
        const hash = this.hash(shingle, i);
        this.hashes[i] = Math.min(this.hashes[i], hash);
      }
    }
  }

  /**
   * Get the signature (hash array)
   */
  getSignature(): number[] {
    return [...this.hashes];
  }

  /**
   * Calculate Jaccard similarity between two MinHash signatures
   */
  static jaccardSimilarity(sig1: number[], sig2: number[]): number {
    if (sig1.length !== sig2.length) return 0;
    
    let matches = 0;
    for (let i = 0; i < sig1.length; i++) {
      if (sig1[i] === sig2[i]) matches++;
    }
    
    return matches / sig1.length;
  }

  /**
   * Create MinHash from text
   */
  static fromText(text: string, hashCount: number = 64): MinHash {
    const minhash = new MinHash(hashCount);
    minhash.update(text);
    return minhash;
  }
}