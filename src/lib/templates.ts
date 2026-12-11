// survey templates - pre-made surveys for common use cases
// saves users from starting from scratch every time

export interface SurveyTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  questions: Array<{
    type: 'single' | 'multi' | 'rating' | 'text';
    text: string;
    options?: string[];
  }>;
}

export const TEMPLATES: SurveyTemplate[] = [
  {
    id: 'customer-satisfaction',
    name: 'Customer Satisfaction Survey',
    description: 'Measure how happy your customers are',
    category: 'Business',
    questions: [
      { type: 'rating', text: 'How satisfied are you with our product?', options: ['1', '2', '3', '4', '5'] },
      { type: 'single', text: 'How likely are you to recommend us?', options: ['Very likely', 'Somewhat likely', 'Neutral', 'Unlikely'] },
      { type: 'text', text: 'What could we improve?' },
    ],
  },
  {
    id: 'employee-engagement',
    name: 'Employee Engagement Survey',
    description: 'Check how engaged your team is',
    category: 'HR',
    questions: [
      { type: 'rating', text: 'I feel valued at work', options: ['1', '2', '3', '4', '5'] },
      { type: 'single', text: 'How often do you feel motivated?', options: ['Always', 'Often', 'Sometimes', 'Rarely', 'Never'] },
      { type: 'text', text: 'What would make your work experience better?' },
    ],
  },
  {
    id: 'event-feedback',
    name: 'Event Feedback Form',
    description: 'Get feedback after an event',
    category: 'Events',
    questions: [
      { type: 'rating', text: 'Overall event quality', options: ['1', '2', '3', '4', '5'] },
      { type: 'multi', text: 'What did you enjoy most?', options: ['Speakers', 'Networking', 'Content', 'Venue', 'Food'] },
      { type: 'text', text: 'Any suggestions for next time?' },
    ],
  },
  {
    id: 'product-research',
    name: 'Product Market Fit Survey',
    description: 'Validate your product idea',
    category: 'Product',
    questions: [
      { type: 'single', text: 'How would you feel if you could no longer use this product?', options: ['Very disappointed', 'Somewhat disappointed', 'Not disappointed'] },
      { type: 'text', text: 'What is the main benefit you receive from this product?' },
      { type: 'text', text: 'How can we improve this product for you?' },
    ],
  },
];

/**
 * Get templates by category.
 */
export function getTemplatesByCategory(category: string): SurveyTemplate[] {
  return TEMPLATES.filter(t => t.category.toLowerCase() === category.toLowerCase());
}

/**
 * Search templates by name or description.
 */
export function searchTemplates(query: string): SurveyTemplate[] {
  const lower = query.toLowerCase();
  return TEMPLATES.filter(t =>
    t.name.toLowerCase().includes(lower) ||
    t.description.toLowerCase().includes(lower)
  );
}
