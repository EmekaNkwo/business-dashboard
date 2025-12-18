import { PromptData } from './promptsData';

export const getPromptStyles = (type: PromptData['type']) => {
    switch (type) {
        case 'question':
            return {
                gradient: 'from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30',
                border: 'border-orange-200 dark:border-orange-700',
                iconBg: 'bg-orange-100 dark:bg-orange-900/40',
                iconColor: 'text-orange-600 dark:text-orange-400',
            };
        case 'tip':
            return {
                gradient: 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
                border: 'border-blue-200 dark:border-blue-700',
                iconBg: 'bg-blue-100 dark:bg-blue-900/40',
                iconColor: 'text-blue-600 dark:text-blue-400',
            };
        case 'reminder':
            return {
                gradient: 'from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30',
                border: 'border-yellow-200 dark:border-yellow-700',
                iconBg: 'bg-yellow-100 dark:bg-yellow-900/40',
                iconColor: 'text-yellow-600 dark:text-yellow-400',
            };
        case 'achievement':
            return {
                gradient: 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30',
                border: 'border-green-200 dark:border-green-700',
                iconBg: 'bg-green-100 dark:bg-green-900/40',
                iconColor: 'text-green-600 dark:text-green-400',
            };
        default:
            return {
                gradient: 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700',
                border: 'border-gray-200 dark:border-gray-700',
                iconBg: 'bg-gray-100 dark:bg-gray-700',
                iconColor: 'text-gray-600 dark:text-gray-400',
            };
    }
};

export const getPriorityBadge = (priority?: PromptData['priority']) => {
    switch (priority) {
        case 'high':
            return 'bg-red-500';
        case 'medium':
            return 'bg-yellow-500';
        case 'low':
            return 'bg-green-500';
        default:
            return 'bg-gray-500';
    }
};

