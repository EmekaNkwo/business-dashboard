"use client";

import { PromptCard } from "./PromptCard";
import { BusinessPromptHeader } from "./BusinessPromptHeader";
import { useBusinessPrompt } from "./useBusinessPrompt";

export const BusinessPrompt = () => {
  const { activePrompts, hasActivePrompts, handleClose, handleAction } =
    useBusinessPrompt();

  if (!hasActivePrompts) {
    return null;
  }

  return (
    <div className="space-y-4">
      <BusinessPromptHeader />

      <div className="space-y-3">
        {activePrompts.map((prompt) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            onClose={handleClose}
            onAction={handleAction}
          />
        ))}
      </div>
    </div>
  );
};
