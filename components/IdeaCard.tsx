"use client";

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Clock, Target, Database, TrendingUp, ExternalLink } from 'lucide-react';
import { SaveButton } from './SaveButton';
import { CopyButton } from './CopyButton';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';
import { Idea } from '@/lib/types';
import { generatePrompts } from '@/lib/generation';

interface IdeaCardProps {
  idea: Idea;
  showPrompts?: boolean;
}

export const IdeaCard = ({ idea, showPrompts = false }: IdeaCardProps) => {
  const { language } = useAppStore();

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };

  const timeframeColors = {
    Weekend: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Short: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    Full: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="line-clamp-2 text-lg leading-tight">
              {idea.title}
            </CardTitle>
            <CardDescription className="mt-2 line-clamp-3">
              {idea.summary}
            </CardDescription>
          </div>
          <Link
            href={`/idea/${idea.id}`}
            className="flex-shrink-0 p-1 hover:bg-muted rounded-sm transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          <Badge variant="outline" className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            {idea.domain}
          </Badge>
          <Badge className={difficultyColors[idea.difficulty]}>
            {getTranslation(idea.difficulty, language)}
          </Badge>
          <Badge className={timeframeColors[idea.timeframe]}>
            <Clock className="h-3 w-3 mr-1" />
            {getTranslation(idea.timeframe, language)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-grow flex flex-col space-y-4">
        {/* Tech Stack */}
        <div>
          <h4 className="text-sm font-medium mb-2 text-muted-foreground">
            {getTranslation('techStack', language)}
          </h4>
          <div className="flex flex-wrap gap-1">
            {idea.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Constraints */}
        {idea.constraints.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">
              {getTranslation('constraints', language)}
            </h4>
            <div className="flex flex-wrap gap-1">
              {idea.constraints.map((constraint) => (
                <Badge key={constraint} variant="outline" className="text-xs">
                  {constraint}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Separator />

        {/* Specification Preview */}
        <div className="space-y-3 flex-grow">
          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
              <Target className="h-4 w-4" />
              {getTranslation('userStories', language)} ({idea.spec.userStories.length})
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {idea.spec.userStories.slice(0, 2).map((story, index) => (
                <li key={index} className="line-clamp-1">• {story}</li>
              ))}
              {idea.spec.userStories.length > 2 && (
                <li className="text-xs italic">
                  +{idea.spec.userStories.length - 2} more...
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
              <Database className="h-4 w-4" />
              {getTranslation('dataModel', language)} ({idea.spec.dataModel.length})
            </h4>
            <div className="flex flex-wrap gap-1">
              {idea.spec.dataModel.slice(0, 3).map((model) => (
                <Badge key={model} variant="outline" className="text-xs">
                  {model}
                </Badge>
              ))}
              {idea.spec.dataModel.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{idea.spec.dataModel.length - 3}
                </Badge>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              {getTranslation('metrics', language)} ({idea.spec.metrics.length})
            </h4>
            <div className="text-sm text-muted-foreground">
              {idea.spec.metrics[0] && (
                <div className="line-clamp-1">• {idea.spec.metrics[0]}</div>
              )}
              {idea.spec.metrics.length > 1 && (
                <div className="text-xs italic">
                  +{idea.spec.metrics.length - 1} more metrics...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-2">
            <SaveButton idea={idea} />
            {showPrompts && (
              <CopyButton 
                text={generatePrompts(idea).buildPrompt} 
                variant="ghost"
              />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};