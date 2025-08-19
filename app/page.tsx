"use client";

import { useEffect } from 'react';
import { FilterBar } from '@/components/FilterBar';
import { IdeaCard } from '@/components/IdeaCard';
import { EmptyState } from '@/components/EmptyState';
import { IdeaCardSkeleton } from '@/components/Skeleton';
import { useAppStore } from '@/store/useAppStore';
import { SAMPLE_IDEA } from '@/lib/generation';

export default function HomePage() {
  const { ideas, isLoading, generateNewIdeas } = useAppStore();

  // Load sample idea on first visit
  useEffect(() => {
    if (ideas.length === 0 && !isLoading) {
      // Show sample idea immediately, then generate more
      useAppStore.setState({ ideas: [SAMPLE_IDEA] });
      setTimeout(() => generateNewIdeas(4), 100);
    }
  }, [ideas.length, isLoading, generateNewIdeas]);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          CSE Project Idea Generator
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Generate unique Computer Science & Engineering project ideas with AI-ready prompts. 
          Perfect for students, researchers, and developers looking for inspiration.
        </p>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Results */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            {isLoading ? 'Generating Ideas...' : `Project Ideas (${ideas.length})`}
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <IdeaCardSkeleton key={i} />
            ))}
          </div>
        ) : ideas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} showPrompts />
            ))}
          </div>
        ) : (
          <EmptyState type="no-results" />
        )}
      </div>

      {/* Usage Tips */}
      {!isLoading && ideas.length > 0 && (
        <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold text-lg">💡 How to Use</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">🎯 For Students:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Use filters to match your skill level</li>
                <li>• Copy "Build Prompt" to get code scaffolding</li>
                <li>• Save favorites for future reference</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🚀 For Developers:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Use "Plan Prompt" for project documentation</li>
                <li>• Export saved ideas as JSON</li>
                <li>• Share permalinks with team members</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}