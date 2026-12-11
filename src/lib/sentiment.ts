/**
 * Sentiment analysis for survey responses.
 *
 * Simple keyword-based sentiment analysis.
 * Production would use NLP library or API.
 *
 * TODO: Integrate with actual NLP service
 * TODO: Add support for multiple languages
 * TODO: Improve accuracy with context awareness
 */

const POSITIVE_WORDS = [
  'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic',
  'love', 'like', 'best', 'happy', 'pleased', 'satisfied',
  'awesome', 'outstanding', 'perfect', 'nice', 'positive',
];

const NEGATIVE_WORDS = [
  'bad', 'terrible', 'awful', 'horrible', 'worst', 'hate',
  'dislike', 'poor', 'unhappy', 'disappointed', 'frustrated',
  'annoying', 'boring', 'difficult', 'negative', 'problem',
];

export type Sentiment = 'positive' | 'negative' | 'neutral';

export interface SentimentResult {
  sentiment: Sentiment;
  score: number;  // -1 to 1
  keywords: string[];
}

/**
 * Analyze sentiment of text.
 */
export function analyzeSentiment(text: string): SentimentResult {
  const lower = text.toLowerCase();
  const words = lower.split(/\s+/);

  let positiveCount = 0;
  let negativeCount = 0;
  const foundKeywords: string[] = [];

  for (const word of words) {
    const clean = word.replace(/[^a-z]/g, '');

    if (POSITIVE_WORDS.includes(clean)) {
      positiveCount++;
      foundKeywords.push(clean);
    } else if (NEGATIVE_WORDS.includes(clean)) {
      negativeCount++;
      foundKeywords.push(clean);
    }
  }

  const total = positiveCount + negativeCount;
  let score = 0;

  if (total > 0) {
    score = (positiveCount - negativeCount) / total;
  }

  let sentiment: Sentiment = 'neutral';
  if (score > 0.2) sentiment = 'positive';
  else if (score < -0.2) sentiment = 'negative';

  return { sentiment, score, keywords: foundKeywords };
}

/**
 * Analyze sentiment for multiple responses.
 */
export function analyzeBatchSentiment(responses: string[]): SentimentResult[] {
  return responses.map(analyzeSentiment);
}

/**
 * Get aggregate sentiment statistics.
 */
export function getSentimentStats(results: SentimentResult[]): {
  positive: number;
  negative: number;
  neutral: number;
  averageScore: number;
} {
  const positive = results.filter(r => r.sentiment === 'positive').length;
  const negative = results.filter(r => r.sentiment === 'negative').length;
  const neutral = results.filter(r => r.sentiment === 'neutral').length;
  const averageScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;

  return { positive, negative, neutral, averageScore };
}
