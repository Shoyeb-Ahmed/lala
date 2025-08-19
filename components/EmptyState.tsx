"use client";

import { Button } from '@/components/ui/button';
import { Lightbulb, Shuffle, BookOpen } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';

interface EmptyStateProps {
  type: 'no-results' | 'saved-empty';
}

export const EmptyState = ({ type }: EmptyStateProps) => {
  const { language, generateSurprise } = useAppStore();

  const config = {
    'no-results': {
      icon: Lightbulb,
      message: getTranslation('noResults', language),
      action: (
        <Button onClick={() => generateSurprise()} className="flex items-center gap-2">
          <Shuffle className="h-4 w-4" />
          {getTranslation('surpriseMe', language)}
        </Button>
      )
    },
    'saved-empty': {
      icon: BookOpen,
      message: getTranslation('saved_empty', language),
      action: null
    }
  };

  const { icon: Icon, message, action } = config[type];

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="rounded-full bg-muted p-6 mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <p className="text-lg text-muted-foreground max-w-md mb-6">
        {message}
      </p>
      {action}
    </div>
  );
};