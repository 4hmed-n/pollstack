"use client";

// Client-side store using localStorage for static export compatibility

export interface Question {
  id: string;
  type: "single" | "multi" | "rating" | "text";
  text: string;
  options?: string[];
  required?: boolean;
  logic?: {
    skipTo?: string;
    condition?: { questionId: string; answer: string };
  };
}

export interface Survey {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  createdAt: string;
  anonymous?: boolean;
}

export interface Response {
  id: string;
  surveyId: string;
  answers: Record<string, string | string[] | number>;
  createdAt: string;
  respondentId?: string;
}

const SURVEYS_KEY = "pollstack_surveys";
const RESPONSES_KEY = "pollstack_responses";

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function createSurvey(survey: Survey): void {
  const surveys = readStorage<Survey[]>(SURVEYS_KEY, []);
  surveys.push(survey);
  writeStorage(SURVEYS_KEY, surveys);
  writeStorage(`${RESPONSES_KEY}_${survey.id}`, []);
}

export function getSurvey(id: string): Survey | undefined {
  return readStorage<Survey[]>(SURVEYS_KEY, []).find((s) => s.id === id);
}

export function listSurveys(): Survey[] {
  return readStorage<Survey[]>(SURVEYS_KEY, []);
}

export function addResponse(surveyId: string, response: Response): void {
  const key = `${RESPONSES_KEY}_${surveyId}`;
  const responses = readStorage<Response[]>(key, []);
  responses.push(response);
  writeStorage(key, responses);
}

export function getResponses(surveyId: string): Response[] {
  return readStorage<Response[]>(`${RESPONSES_KEY}_${surveyId}`, []);
}

export function deleteSurvey(id: string): void {
  const surveys = readStorage<Survey[]>(SURVEYS_KEY, []);
  writeStorage(
    SURVEYS_KEY,
    surveys.filter((s) => s.id !== id),
  );
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(`${RESPONSES_KEY}_${id}`);
  }
}
