"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Clock, Target, Database, TrendingUp, Zap } from 'lucide-react';
import { SaveButton } from '@/components/SaveButton';
import { PromptPanel } from '@/components/PromptPanel';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';
import { Idea } from '@/lib/types';
import { generateIdea } from '@/lib/generation';

export default function IdeaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { language, ideas, savedIdeas } = useAppStore();
  const [idea, setIdea] = useState<Idea | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ideaId = params.id as string;
    
    // First, try to find the idea in current ideas or saved ideas
    const foundIdea = ideas.find(i => i.id === ideaId) || 
                     savedIdeas.find(i => i.id === ideaId);
    
    if (foundIdea) {
      setIdea(foundIdea);
      setLoading(false);
    } else {
      // Try to reconstruct the idea from the ID
      // This is a simplified approach - in a real app, you'd parse the seed properly
      try {
        // For this demo, we'll generate a placeholder idea
        const placeholderIdea: Idea = {
          id: ideaId,
          title: 'Project Idea',
          summary: 'This idea was reconstructed from permalink. Some details may not be accurate.',
          domain: 'Web Development',
          difficulty: 'Intermediate',
          stack: ['React', 'Node.js'],
          constraints: ['Responsive'],
          timeframe: 'Short',
          spec: {
            userStories: ['User can access the application'],
            dataModel: ['User', 'Session'],
            metrics: ['Performance metrics'],
            stretch: ['Additional features']
          },
          seed: ideaId
        };
        setIdea(placeholderIdea);
      } catch (error) {
        console.error('Failed to reconstruct idea:', error);
      }
      setLoading(false);
    }
  }, [params.id, ideas, savedIdeas]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="h-32 bg-muted rounded"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Idea Not Found</h1>
          <p className="text-muted-foreground">
            The requested project idea could not be found.
          </p>
          <Button onClick={() => router.push('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Generator
          </Button>
        </div>
      </div>
    );
  }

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
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight leading-tight">
              {idea.title}
            </h1>
            <p className="text-xl text-muted-foreground mt-4">
              {idea.summary}
            </p>
          </div>
          <SaveButton idea={idea} size="default" />
        </div>

        <div className="flex flex-wrap gap-2">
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Project Details */}
        <div className="space-y-6">
          {/* Tech Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                {getTranslation('techStack', language)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {idea.stack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Constraints */}
          {idea.constraints.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>{getTranslation('constraints', language)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {idea.constraints.map((constraint) => (
                    <Badge key={constraint} variant="outline">
                      {constraint}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Specification */}
          <Card>
            <CardHeader>
              <CardTitle>{getTranslation('specification', language)}</CardTitle>
              <CardDescription>
                Detailed requirements and success criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* User Stories */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  {getTranslation('userStories', language)}
                </h4>
                <ul className="space-y-2">
                  {idea.spec.userStories.map((story, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-muted-foreground mt-1">•</span>
                      <span>{story}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              {/* Data Model */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  {getTranslation('dataModel', language)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {idea.spec.dataModel.map((model) => (
                    <Badge key={model} variant="outline">
                      {model}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Success Metrics */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  {getTranslation('metrics', language)}
                </h4>
                <ul className="space-y-2">
                  {idea.spec.metrics.map((metric, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-muted-foreground mt-1">•</span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stretch Goals */}
              {idea.spec.stretch.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      {getTranslation('stretch', language)}
                    </h4>
                    <ul className="space-y-2">
                      {idea.spec.stretch.map((goal, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <span className="text-muted-foreground mt-1">•</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* AI Prompts */}
        <div>
          <PromptPanel idea={idea} />
        </div>
      </div>
    </div>
  );
}