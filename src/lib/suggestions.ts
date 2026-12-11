// AI question suggestions for pollstack
// uses simple templates and patterns, not real AI
// but gives users a starting point

export interface QuestionSuggestion {
  category: string;
  question: string;
  type: 'single' | 'multi' | 'rating' | 'text';
  options?: string[];
}

const SUGGESTIONS: QuestionSuggestion[] = [
  // Customer feedback
  { category: 'Customer', question: 'How satisfied are you with our service?', type: 'rating', options: ['1', '2', '3', '4', '5'] },
  { category: 'Customer', question: 'What feature do you use most?', type: 'single', options: ['Dashboard', 'Reports', 'Settings', 'API'] },
  { category: 'Customer', question: 'What would you like to see improved?', type: 'text' },

  // Employee engagement
  { category: 'Employee', question: 'I feel valued at my workplace', type: 'rating', options: ['1', '2', '3', '4', '5'] },
  { category: 'Employee', question: 'How often do you receive constructive feedback?', type: 'single', options: ['Weekly', 'Monthly', 'Rarely', 'Never'] },
  { category: 'Employee', question: 'What would make your work experience better?', type: 'text' },

  // Product research
  { category: 'Product', question: 'How likely are you to recommend this product?', type: 'rating', options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
  { category: 'Product', question: 'Which features are most important to you?', type: 'multi', options: ['Speed', 'Reliability', 'Price', 'Support', 'Features'] },
  { category: 'Product', question: 'What problem does this product solve for you?', type: 'text' },

  // Event feedback
  { category: 'Event', question: 'How would you rate the overall event?', type: 'rating', options: ['1', '2', '3', '4', '5'] },
  { category: 'Event', question: 'Which session was most valuable?', type: 'single', options: ['Keynote', 'Workshop A', 'Workshop B', 'Networking'] },
  { category: 'Event', question: 'What topics should we cover next time?', type: 'text' },

  // Education
  { category: 'Education', question: 'How clear was the course material?', type: 'rating', options: ['1', '2', '3', '4', '5'] },
  { category: 'Education', question: 'Which learning method works best for you?', type: 'single', options: ['Video', 'Reading', 'Hands-on', 'Discussion'] },
  { category: 'Education', question: 'What additional resources would be helpful?', type: 'text' },
];

/**
 * Get suggestions by category.
 */
export function getSuggestionsByCategory(category: string): QuestionSuggestion[] {
  return SUGGESTIONS.filter(s => s.category.toLowerCase() === category.toLowerCase());
}

/**
 * Get random suggestions.
 */
export function getRandomSuggestions(count: number = 3): QuestionSuggestion[] {
  const shuffled = [...SUGGESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Search suggestions by keyword.
 */
export function searchSuggestions(query: string): QuestionSuggestion[] {
  const lower = query.toLowerCase();
  return SUGGESTIONS.filter(s =>
    s.question.toLowerCase().includes(lower) ||
    s.category.toLowerCase().includes(lower)
  );
}
