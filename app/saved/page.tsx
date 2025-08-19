"use client";

import { Button } from '@/components/ui/button';
import { IdeaCard } from '@/components/IdeaCard';
import { EmptyState } from '@/components/EmptyState';
import { Download, Upload } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';

export default function SavedPage() {
  const { language, savedIdeas, exportSavedIdeas, importSavedIdeas } = useAppStore();

  const handleExport = () => {
    const data = exportSavedIdeas();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cse-project-ideas-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          if (content) {
            const success = importSavedIdeas(content);
            if (success) {
              // You could show a success toast here
              console.log('Ideas imported successfully');
            } else {
              // You could show an error toast here
              console.error('Failed to import ideas');
            }
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {getTranslation('saved', language)}
          </h1>
          <p className="text-muted-foreground mt-2">
            Your collection of saved project ideas
          </p>
        </div>

        {savedIdeas.length > 0 && (
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleImport} className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              {getTranslation('import', language)}
            </Button>
            <Button variant="outline" onClick={handleExport} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              {getTranslation('export', language)}
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      {savedIdeas.length > 0 ? (
        <div className="space-y-6">
          <div className="text-sm text-muted-foreground">
            {savedIdeas.length} saved idea{savedIdeas.length !== 1 ? 's' : ''}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedIdeas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} showPrompts />
            ))}
          </div>
        </div>
      ) : (
        <EmptyState type="saved-empty" />
      )}
    </div>
  );
}