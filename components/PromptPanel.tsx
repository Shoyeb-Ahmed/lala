"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Scissors, Code, FileText } from 'lucide-react';
import { CopyButton } from './CopyButton';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';
import { Idea, PromptBundle } from '@/lib/types';
import { generatePrompts } from '@/lib/generation';

interface PromptPanelProps {
  idea: Idea;
}

export const PromptPanel = ({ idea }: PromptPanelProps) => {
  const { language } = useAppStore();
  const [prompts] = useState<PromptBundle>(() => generatePrompts(idea));
  const [shortenedPrompts, setShortenedPrompts] = useState<Partial<PromptBundle>>({});

  const shortenPrompt = (text: string): string => {
    // Simple shortening logic - remove detailed explanations and keep core requirements
    const lines = text.split('\n');
    const importantLines = lines.filter(line => {
      return line.includes(':') || line.match(/^\d+\./) || line.trim().length < 100;
    });
    return importantLines.join('\n');
  };

  const handleShortenPrompt = (type: 'buildPrompt' | 'planPrompt') => {
    const shortened = shortenPrompt(prompts[type]);
    setShortenedPrompts(prev => ({ ...prev, [type]: shortened }));
  };

  const getPromptToShow = (type: 'buildPrompt' | 'planPrompt') => {
    return shortenedPrompts[type] || prompts[type];
  };

  return (
    <div className="bg-card rounded-2xl border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Code className="h-5 w-5" />
        <h3 className="text-lg font-semibold">AI Prompts</h3>
      </div>

      <Tabs defaultValue="build" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="build" className="flex items-center gap-2">
            <Code className="h-4 w-4" />
            {getTranslation('buildPrompt', language)}
          </TabsTrigger>
          <TabsTrigger value="plan" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            {getTranslation('planPrompt', language)}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="build" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Build Implementation Prompt</CardTitle>
                  <CardDescription>
                    Ready-to-use prompt for AI coding assistants
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShortenPrompt('buildPrompt')}
                    className="flex items-center gap-1"
                  >
                    <Scissors className="h-3 w-3" />
                    {getTranslation('shortenPrompt', language)}
                  </Button>
                  <CopyButton text={getPromptToShow('buildPrompt')} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={getPromptToShow('buildPrompt')}
                readOnly
                className="min-h-[300px] font-mono text-sm"
              />
              <div className="mt-2 text-xs text-muted-foreground">
                {getPromptToShow('buildPrompt').length} characters
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plan" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Project Planning Prompt</CardTitle>
                  <CardDescription>
                    Generates detailed PRD/SRS and project timeline
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShortenPrompt('planPrompt')}
                    className="flex items-center gap-1"
                  >
                    <Scissors className="h-3 w-3" />
                    {getTranslation('shortenPrompt', language)}
                  </Button>
                  <CopyButton text={getPromptToShow('planPrompt')} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={getPromptToShow('planPrompt')}
                readOnly
                className="min-h-[300px] font-mono text-sm"
              />
              <div className="mt-2 text-xs text-muted-foreground">
                {getPromptToShow('planPrompt').length} characters
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};