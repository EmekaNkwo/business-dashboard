export interface PromptData {
    id: string;
    title: string;
    description?: string;
    icon: string;
    type: 'question' | 'tip' | 'reminder' | 'achievement';
    actionLabel?: string;
    priority?: 'high' | 'medium' | 'low';
}

export const businessPrompts: PromptData[] = [
    {
        id: '1',
        title: 'How is your business management going?',
        description: 'Track your performance and optimize your workflow',
        icon: '💼',
        type: 'question',
        actionLabel: 'View Report',
        priority: 'high',
    },
    {
        id: '2',
        title: 'Review your monthly expenses',
        description: 'Your expenses have increased by 15% this month',
        icon: '📊',
        type: 'reminder',
        actionLabel: 'Analyze',
        priority: 'high',
    },
    {
        id: '3',
        title: 'Great job on meeting your savings goal!',
        description: 'You\'ve saved 120% of your target this month',
        icon: '🎉',
        type: 'achievement',
        actionLabel: 'Celebrate',
        priority: 'medium',
    },
    {
        id: '4',
        title: 'Tip: Optimize your investment portfolio',
        description: 'Consider diversifying your investments for better returns',
        icon: '💡',
        type: 'tip',
        actionLabel: 'Learn More',
        priority: 'medium',
    },
    {
        id: '5',
        title: 'Upcoming payment reminder',
        description: 'You have 3 payments due in the next 7 days',
        icon: '⏰',
        type: 'reminder',
        actionLabel: 'View Details',
        priority: 'high',
    },
];

