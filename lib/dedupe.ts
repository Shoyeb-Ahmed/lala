import { Idea } from './types';
import { MinHash } from './minhash';

export interface IdeaSignature {
  id: string;
  signature: number[];
}

/**
 * Create a signature for an idea based on title, summary, and tech stack
 */
export const createIdeaSignature = (idea: Idea): IdeaSignature => {
  const combinedText = `${idea.title} ${idea.summary} ${idea.stack.join(' ')}`;
  const minhash = MinHash.fromText(combinedText);
  
  return {
    id: idea.id,
    signature: minhash.getSignature(),
  };
};

/**
 * Find duplicate ideas based on similarity threshold
 */
export const findDuplicates = (
  ideas: Idea[],
  threshold: number = 0.7
): string[] => {
  const signatures = ideas.map(createIdeaSignature);
  const duplicates = new Set<string>();

  for (let i = 0; i < signatures.length; i++) {
    for (let j = i + 1; j < signatures.length; j++) {
      const similarity = MinHash.jaccardSimilarity(
        signatures[i].signature,
        signatures[j].signature
      );
      
      if (similarity >= threshold) {
        duplicates.add(signatures[j].id); // Mark the later one as duplicate
      }
    }
  }

  return Array.from(duplicates);
};

/**
 * Remove duplicates from an array of ideas
 */
export const deduplicateIdeas = (
  ideas: Idea[],
  threshold: number = 0.7
): Idea[] => {
  const duplicateIds = findDuplicates(ideas, threshold);
  return ideas.filter(idea => !duplicateIds.includes(idea.id));
};

/**
 * Check if a new idea is similar to existing ideas
 */
export const isSimilarToExisting = (
  newIdea: Idea,
  existingIdeas: Idea[],
  threshold: number = 0.7
): boolean => {
  if (existingIdeas.length === 0) return false;

  const newSignature = createIdeaSignature(newIdea);
  
  for (const existing of existingIdeas) {
    const existingSignature = createIdeaSignature(existing);
    const similarity = MinHash.jaccardSimilarity(
      newSignature.signature,
      existingSignature.signature
    );
    
    if (similarity >= threshold) {
      return true;
    }
  }
  
  return false;
};