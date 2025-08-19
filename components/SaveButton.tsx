"use client";

import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';
import { Idea } from '@/lib/types';

interface SaveButtonProps {
  idea: Idea;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
}

export const SaveButton = ({ idea, variant = 'outline', size = 'sm' }: SaveButtonProps) => {
  const { language, savedIdeas, saveIdea, unsaveIdea } = useAppStore();
  const isSaved = savedIdeas.some(saved => saved.id === idea.id);

  const handleToggleSave = () => {
    if (isSaved) {
      unsaveIdea(idea.id);
    } else {
      saveIdea(idea);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggleSave}
      className="flex items-center gap-2"
    >
      <Heart 
        className={`h-4 w-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`}
      />
      <span>
        {getTranslation(isSaved ? 'unsave' : 'save', language)}
      </span>
    </Button>
  );
};