import { generateIdea, generateIdeas, generateSurpriseIdeas } from '@/lib/generation';
import { Filters } from '@/lib/types';

describe('Generation', () => {
  const sampleFilters: Filters = {
    domains: ['Web Development'],
    difficulties: ['Intermediate'],
    timeframes: ['Short'],
    stacks: ['React', 'Node.js'],
    constraints: ['Real-time'],
  };

  describe('generateIdea', () => {
    it('should generate a deterministic idea with the same seed', () => {
      const seed = 'test-seed';
      const idea1 = generateIdea(sampleFilters, seed, 0);
      const idea2 = generateIdea(sampleFilters, seed, 0);

      expect(idea1.id).toBe(idea2.id);
      expect(idea1.title).toBe(idea2.title);
      expect(idea1.summary).toBe(idea2.summary);
    });

    it('should generate different ideas with different counters', () => {
      const seed = 'test-seed';
      const idea1 = generateIdea(sampleFilters, seed, 0);
      const idea2 = generateIdea(sampleFilters, seed, 1);

      expect(idea1.id).not.toBe(idea2.id);
      expect(idea1.title).not.toBe(idea2.title);
    });

    it('should respect filter constraints', () => {
      const idea = generateIdea(sampleFilters, 'test-seed', 0);

      expect(sampleFilters.domains).toContain(idea.domain);
      expect(sampleFilters.difficulties).toContain(idea.difficulty);
      expect(sampleFilters.timeframes).toContain(idea.timeframe);
    });

    it('should generate valid idea structure', () => {
      const idea = generateIdea(sampleFilters, 'test-seed', 0);

      expect(idea).toHaveProperty('id');
      expect(idea).toHaveProperty('title');
      expect(idea).toHaveProperty('summary');
      expect(idea).toHaveProperty('domain');
      expect(idea).toHaveProperty('difficulty');
      expect(idea).toHaveProperty('stack');
      expect(idea).toHaveProperty('constraints');
      expect(idea).toHaveProperty('timeframe');
      expect(idea).toHaveProperty('spec');
      expect(idea).toHaveProperty('seed');

      expect(Array.isArray(idea.stack)).toBe(true);
      expect(Array.isArray(idea.constraints)).toBe(true);
      expect(Array.isArray(idea.spec.userStories)).toBe(true);
      expect(Array.isArray(idea.spec.dataModel)).toBe(true);
      expect(Array.isArray(idea.spec.metrics)).toBe(true);
      expect(Array.isArray(idea.spec.stretch)).toBe(true);
    });
  });

  describe('generateIdeas', () => {
    it('should generate the requested number of ideas', () => {
      const ideas = generateIdeas(sampleFilters, 3);
      expect(ideas).toHaveLength(3);
    });

    it('should generate unique ideas', () => {
      const ideas = generateIdeas(sampleFilters, 5);
      const ids = ideas.map(idea => idea.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should work with empty filters', () => {
      const emptyFilters: Filters = {
        domains: [],
        difficulties: [],
        timeframes: [],
        stacks: [],
        constraints: [],
      };
      const ideas = generateIdeas(emptyFilters, 3);
      expect(ideas).toHaveLength(3);
    });
  });

  describe('generateSurpriseIdeas', () => {
    it('should generate surprise ideas', () => {
      const ideas = generateSurpriseIdeas(3);
      expect(ideas).toHaveLength(3);
    });

    it('should generate unique surprise ideas', () => {
      const ideas = generateSurpriseIdeas(5);
      const ids = ideas.map(idea => idea.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });
});