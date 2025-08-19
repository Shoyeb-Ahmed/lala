"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getTranslation } from '@/lib/i18n';

interface CopyButtonProps {
  text: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export const CopyButton = ({ text, variant = 'outline', size = 'sm', className }: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);
  const { language } = useAppStore();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleCopy}
      className={`flex items-center gap-2 ${className}`}
      disabled={copied}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-green-600" />
          <span>{getTranslation('copied', language)}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>{getTranslation('copy', language)}</span>
        </>
      )}
    </Button>
  );
};