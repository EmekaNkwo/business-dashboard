import { useState, useMemo, useCallback } from 'react';
import { businessPrompts, PromptData } from './promptsData';

export const useBusinessPrompt = () => {
  const [dismissedPrompts, setDismissedPrompts] = useState<Set<string>>(new Set());
  const [visiblePrompts, setVisiblePrompts] = useState<PromptData[]>(
    businessPrompts.slice(0, 3) // Show first 3 prompts by default
  );

  const handleClose = useCallback((id: string) => {
    setDismissedPrompts((prev) => new Set(prev).add(id));
    setVisiblePrompts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleAction = useCallback((prompt: PromptData) => {
    console.log('Action clicked for prompt:', prompt);
    // Handle action logic (navigate, show modal, etc.)
  }, []);

  const activePrompts = useMemo(() => {
    return visiblePrompts.filter((prompt) => !dismissedPrompts.has(prompt.id));
  }, [visiblePrompts, dismissedPrompts]);

  const hasActivePrompts = activePrompts.length > 0;

  return {
    activePrompts,
    hasActivePrompts,
    handleClose,
    handleAction,
  };
};

