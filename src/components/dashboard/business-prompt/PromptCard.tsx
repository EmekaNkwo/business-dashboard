"use client";

import { X, ArrowRight } from "lucide-react";
import { PromptData } from "./promptsData";
import { getPromptStyles, getPriorityBadge } from "./promptUtils";

interface PromptCardProps {
  prompt: PromptData;
  onClose?: (id: string) => void;
  onAction?: (prompt: PromptData) => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({
  prompt,
  onClose,
  onAction,
}) => {
  const styles = getPromptStyles(prompt.type);

  return (
    <div
      className={`
        bg-gradient-to-r ${styles.gradient} rounded-lg p-3 sm:p-4
        border ${styles.border} relative
        transition-all duration-300 active:scale-[0.98] sm:hover:shadow-md dark:sm:hover:shadow-lg sm:hover:scale-[1.02]
        group
      `}
    >
      {/* Priority Badge */}
      {prompt.priority && (
        <div
          className={`
            absolute top-2 right-10 w-2 h-2 rounded-full ${getPriorityBadge(
              prompt.priority
            )}
            animate-pulse
          `}
        />
      )}

      {/* Close Button */}
      <button
        onClick={() => onClose?.(prompt.id)}
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/50 dark:hover:bg-black/20 transition-colors"
        aria-label="Close prompt"
      >
        <X className="w-4 h-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white" />
      </button>

      <div className="flex items-start gap-2 sm:gap-3 pr-6 sm:pr-8">
        {/* Icon */}
        <div
          className={`
            ${styles.iconBg} p-2 sm:p-2.5 rounded-lg
            text-xl sm:text-2xl flex-shrink-0
            transition-transform duration-300 sm:group-hover:scale-110
          `}
        >
          {prompt.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mb-0.5 sm:mb-1">
            {prompt.title}
          </h4>
          {prompt.description && (
            <p className="text-xs text-gray-600 dark:text-gray-300 mb-2 sm:mb-3 leading-relaxed">
              {prompt.description}
            </p>
          )}

          {/* Action Button */}
          {prompt.actionLabel && (
            <button
              onClick={() => onAction?.(prompt)}
              className={`
                inline-flex items-center gap-1.5 text-xs font-medium
                ${styles.iconColor} hover:underline
                transition-all duration-200
              `}
            >
              {prompt.actionLabel}
              <ArrowRight className={`w-3 h-3 ${styles.iconColor}`} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
