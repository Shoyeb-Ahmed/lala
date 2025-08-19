import { z } from 'zod';

export const DifficultySchema = z.enum(['Beginner', 'Intermediate', 'Advanced']);
export const TimeframeSchema = z.enum(['Weekend', 'Short', 'Full']);
export const LanguageSchema = z.enum(['en', 'bn']);

export const IdeaSpecSchema = z.object({
  userStories: z.array(z.string()),
  dataModel: z.array(z.string()),
  metrics: z.array(z.string()),
  stretch: z.array(z.string()),
});

export const IdeaSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  domain: z.string(),
  difficulty: DifficultySchema,
  stack: z.array(z.string()),
  constraints: z.array(z.string()),
  timeframe: TimeframeSchema,
  spec: IdeaSpecSchema,
  seed: z.string(),
});

export const FiltersSchema = z.object({
  domains: z.array(z.string()),
  difficulties: z.array(DifficultySchema),
  timeframes: z.array(TimeframeSchema),
  stacks: z.array(z.string()),
  constraints: z.array(z.string()),
});

export const PromptBundleSchema = z.object({
  buildPrompt: z.string(),
  planPrompt: z.string(),
});

export type Difficulty = z.infer<typeof DifficultySchema>;
export type Timeframe = z.infer<typeof TimeframeSchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type IdeaSpec = z.infer<typeof IdeaSpecSchema>;
export type Idea = z.infer<typeof IdeaSchema>;
export type Filters = z.infer<typeof FiltersSchema>;
export type PromptBundle = z.infer<typeof PromptBundleSchema>;

// Generation pools
export interface GenerationPools {
  domains: string[];
  stacks: string[];
  constraints: string[];
  prefixes: string[];
  suffixes: string[];
  technologies: string[];
  contexts: string[];
}