"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Shuffle, Zap } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';
import { Filters } from '@/lib/types';

const filterOptions = {
  domains: [
    'Web Development', 'Mobile Apps', 'Machine Learning', 'IoT', 'Blockchain',
    'Game Development', 'Data Science', 'Cybersecurity', 'AR/VR', 'Cloud Computing'
  ],
  difficulties: ['Beginner', 'Intermediate', 'Advanced'],
  timeframes: ['Weekend', 'Short', 'Full'],
  stacks: [
    'React', 'Next.js', 'Vue.js', 'Node.js', 'Python', 'Django', 'FastAPI',
    'MongoDB', 'PostgreSQL', 'TensorFlow', 'React Native', 'Flutter'
  ],
  constraints: [
    'Offline-first', 'Privacy-first', 'Real-time', 'Scalable', 'Accessible',
    'Mobile-responsive', 'Cross-platform', 'Open-source', 'Secure'
  ]
};

export const FilterBar = () => {
  const { 
    language, 
    filters, 
    setFilters, 
    generateNewIdeas, 
    generateSurprise, 
    isLoading 
  } = useAppStore();

  const handleFilterChange = (
    category: keyof Filters,
    value: string,
    checked: boolean
  ) => {
    const newFilters = { ...filters };
    const currentArray = newFilters[category] as string[];
    
    if (checked) {
      if (!currentArray.includes(value)) {
        newFilters[category] = [...currentArray, value] as any;
      }
    } else {
      newFilters[category] = currentArray.filter(item => item !== value) as any;
    }
    
    setFilters(newFilters);
  };

  const clearFilters = () => {
    setFilters({
      domains: [],
      difficulties: [],
      timeframes: [],
      stacks: [],
      constraints: [],
    });
  };

  const hasActiveFilters = Object.values(filters).some(arr => arr.length > 0);

  return (
    <div className="bg-card rounded-2xl border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(filterOptions).map(([category, options]) => (
          <div key={category} className="space-y-3">
            <Label className="text-sm font-medium capitalize">
              {getTranslation(category as any, language)}
            </Label>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {options.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${category}-${option}`}
                    checked={(filters[category as keyof Filters] as string[]).includes(option)}
                    onCheckedChange={(checked) =>
                      handleFilterChange(category as keyof Filters, option, checked as boolean)
                    }
                  />
                  <Label
                    htmlFor={`${category}-${option}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {category === 'difficulties' || category === 'timeframes'
                      ? getTranslation(option as any, language)
                      : option
                    }
                  </Label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex flex-wrap items-center gap-3">
        <Button 
          onClick={() => generateNewIdeas()}
          disabled={isLoading}
          className="flex items-center gap-2"
        >
          <Zap className="h-4 w-4" />
          {getTranslation('generate', language)}
        </Button>
        
        <Button 
          variant="outline" 
          onClick={() => generateSurprise()}
          disabled={isLoading}
          className="flex items-center gap-2"
        >
          <Shuffle className="h-4 w-4" />
          {getTranslation('surpriseMe', language)}
        </Button>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([category, values]) =>
            (values as string[]).map(value => (
              <Badge 
                key={`${category}-${value}`}
                variant="secondary"
                className="text-xs"
              >
                {category === 'difficulties' || category === 'timeframes'
                  ? getTranslation(value as any, language)
                  : value
                }
              </Badge>
            ))
          )}
        </div>
      )}
    </div>
  );
};